<template>
  <div class="music-dock" :class="{expanded}">
    <transition name="music-panel">
      <div v-if="expanded" class="music-panel">
        <div class="music-head">
          <p class="music-kicker">NOW PLAYING</p>
          <button type="button" class="music-close" aria-label="收起播放器" @click="expanded = false">×</button>
        </div>
        <p class="music-title">渚</p>
        <p class="music-artist">麻枝准 · CLANNAD OST</p>

        <input
          class="music-progress"
          type="range"
          min="0"
          :max="duration || 0"
          step="0.1"
          :value="currentTime"
          :disabled="!duration"
          aria-label="播放进度"
          @input="seek"
        />
        <div class="music-time">
          <span>{{ formatTime(currentTime) }}</span>
          <span>{{ formatTime(duration) }}</span>
        </div>

        <div class="music-controls">
          <button type="button" class="music-play" :aria-label="isPlaying ? '暂停' : '播放'" @click="togglePlay">
            <span v-if="isPlaying">❚❚</span>
            <span v-else>▶</span>
          </button>
          <div class="music-volume">
            <span aria-hidden="true">🔈</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              :value="volume"
              aria-label="音量"
              @input="changeVolume"
            />
          </div>
        </div>

        <p v-if="errorText" class="music-error">{{ errorText }}</p>
      </div>
    </transition>

    <div class="music-bar">
      <button type="button" class="music-main" :aria-label="isPlaying ? '暂停音乐' : '播放音乐'" @click="togglePlay">
        <span class="music-disc" :class="{spinning: isPlaying}" aria-hidden="true">♪</span>
        <span class="music-bar-text">{{ isPlaying ? '正在播放 · 渚' : '播放 · 渚' }}</span>
      </button>
      <button type="button" class="music-expand" :aria-label="expanded ? '收起播放器' : '展开播放器'" @click="expanded = !expanded">
        {{ expanded ? '▾' : '▴' }}
      </button>
    </div>

    <audio
      ref="audio"
      :src="src"
      preload="auto"
      loop
      @loadedmetadata="syncDuration"
      @durationchange="syncDuration"
      @timeupdate="syncTime"
      @play="isPlaying = true"
      @pause="isPlaying = false"
      @error="onError"
    />
  </div>
</template>

<script setup lang="ts">
import {withBase} from 'vitepress'
import {onBeforeUnmount, onMounted, ref} from 'vue'
import {formatTime} from '../utils'

const src = withBase('/music/nagisa.mp3')
const audio = ref<HTMLAudioElement | null>(null)
const expanded = ref(false)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(0.4)
const errorText = ref('')

const syncDuration = () => {
  if (audio.value && Number.isFinite(audio.value.duration)) {
    duration.value = audio.value.duration
  }
}

const syncTime = () => {
  if (audio.value) {
    currentTime.value = audio.value.currentTime
  }
}

const seek = (event: Event) => {
  const value = Number((event.target as HTMLInputElement).value)
  if (audio.value && Number.isFinite(value)) {
    audio.value.currentTime = value
    currentTime.value = value
  }
}

let stopWaitingForGesture: () => void = () => {}

const playAudio = (): Promise<boolean> => {
  const element = audio.value
  if (!element) {
    return Promise.resolve(false)
  }
  return element
    .play()
    .then(() => {
      errorText.value = ''
      stopWaitingForGesture()
      return true
    })
    .catch(() => false)
}

const waitForGesture = () => {
  const handler = (event: Event) => {
    const target = event.target as Element | null
    // 播放器自己的按钮由 togglePlay 处理，避免「点击播放反而被暂停」
    if (target && typeof target.closest === 'function' && target.closest('.music-dock')) {
      return
    }
    stopWaitingForGesture()
    void playAudio()
  }
  document.addEventListener('pointerdown', handler, {passive: true})
  document.addEventListener('keydown', handler)
  document.addEventListener('touchstart', handler, {passive: true})
  stopWaitingForGesture = () => {
    document.removeEventListener('pointerdown', handler)
    document.removeEventListener('keydown', handler)
    document.removeEventListener('touchstart', handler)
    stopWaitingForGesture = () => {}
  }
}

const togglePlay = () => {
  const element = audio.value
  if (!element) {
    return
  }
  if (element.paused) {
    stopWaitingForGesture()
    void playAudio()
  } else {
    element.pause()
  }
}

const changeVolume = (event: Event) => {
  const value = Number((event.target as HTMLInputElement).value)
  volume.value = value
  if (audio.value) {
    audio.value.volume = value
  }
  try {
    localStorage.setItem('dajie-music-volume', String(value))
  } catch {
    // 忽略隐私模式下的存储失败
  }
}

const onError = () => {
  errorText.value = '音频加载失败，请稍后再试。'
  isPlaying.value = false
}

onMounted(() => {
  let saved = 0.4
  try {
    const stored = localStorage.getItem('dajie-music-volume')
    if (stored !== null && Number.isFinite(Number(stored))) {
      saved = Math.min(1, Math.max(0, Number(stored)))
    }
  } catch {
    // 忽略隐私模式下的读取失败
  }
  volume.value = saved
  if (audio.value) {
    audio.value.volume = saved
  }

  // 进入站点即自动循环播放；浏览器拦截自动播放时，等用户第一次交互再开始
  void playAudio().then((played) => {
    if (!played) {
      waitForGesture()
    }
  })
})

onBeforeUnmount(() => {
  stopWaitingForGesture()
  if (audio.value) {
    audio.value.pause()
  }
})
</script>

<style scoped>
.music-dock {
  position: fixed;
  bottom: 20px;
  left: 20px;
  z-index: 60;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.music-bar {
  display: flex;
  align-items: stretch;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-elv);
  box-shadow: 0 10px 30px -14px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(12px);
}

.music-main {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  background: transparent;
  padding: 7px 12px 7px 8px;
  color: var(--vp-c-text-1);
  cursor: pointer;
}

.music-disc {
  display: grid;
  width: 26px;
  height: 26px;
  place-items: center;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 13px;
  line-height: 1;
}

.music-disc.spinning {
  animation: spin 6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.music-bar-text {
  font-size: 12px;
  white-space: nowrap;
}

.music-expand {
  border: 0;
  border-left: 1px solid var(--vp-c-divider);
  background: transparent;
  padding: 0 10px;
  color: var(--vp-c-text-3);
  cursor: pointer;
  font-size: 11px;
}

.music-expand:hover,
.music-main:hover {
  color: var(--vp-c-brand-1);
}

.music-panel {
  width: min(272px, calc(100vw - 40px));
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-elv);
  padding: 16px 16px 14px;
  box-shadow: 0 18px 50px -20px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(16px);
}

.music-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.music-kicker {
  margin: 0;
  color: var(--vp-c-brand-1);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
}

.music-close {
  border: 0;
  background: transparent;
  color: var(--vp-c-text-3);
  cursor: pointer;
  font-size: 17px;
  line-height: 1;
}

.music-title {
  margin: 8px 0 0;
  color: var(--vp-c-text-1);
  font-size: 18px;
  font-weight: 600;
}

.music-artist {
  margin: 2px 0 12px;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.music-progress {
  width: 100%;
  height: 4px;
  margin: 0;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.music-progress:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.music-time {
  display: flex;
  justify-content: space-between;
  margin-top: 4px;
  color: var(--vp-c-text-3);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}

.music-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
}

.music-play {
  display: grid;
  flex: none;
  width: 34px;
  height: 34px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  color: #fff;
  cursor: pointer;
  font-size: 12px;
}

.music-play:hover {
  background: var(--vp-c-brand-2);
}

.music-volume {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 6px;
}

.music-volume span {
  font-size: 12px;
}

.music-volume input {
  width: 100%;
  height: 3px;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.music-error {
  margin: 8px 0 0;
  color: var(--vp-c-danger-1);
  font-size: 11px;
}

.music-panel-enter-active,
.music-panel-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.music-panel-enter-from,
.music-panel-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

@media (max-width: 640px) {
  .music-dock {
    bottom: 14px;
    left: 12px;
  }

  .music-bar-text {
    display: none;
  }
}

@media print {
  .music-dock {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .music-disc.spinning {
    animation: none;
  }
}
</style>
