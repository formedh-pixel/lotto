<script setup>
import { computed } from 'vue';
import { useLottoStore } from '../stores/lotto';

const emit = defineEmits(['back']);
const lottoStore = useLottoStore();

const history = computed(() => lottoStore.history);

const numberCounts = computed(() => {
  const counts = {};
  history.value.forEach(entry => {
    entry.numbers.forEach(number => {
      counts[number] = (counts[number] || 0) + 1;
    });
  });
  return counts;
});

const sortedFrequency = computed(() => {
  return Object.entries(numberCounts.value)
    .map(([number, count]) => ({ number: parseInt(number), count }))
    .sort((a, b) => b.count - a.count);
});


const getNumberColorClass = (number) => {
  if (number <= 10) return 'yellow-ball';
  if (number <= 20) return 'blue-ball';
  if (number <= 30) return 'red-ball';
  if (number <= 40) return 'black-ball';
  return 'green-ball';
};

const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ko-KR', {
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit'
    });
}

const goBack = () => {
  emit('back');
};
</script>

<template>
  <div class="statistics-view">
    <h2>통계</h2>
    <div class="stats-container">
        <div class="history-section">
            <h3>생성 기록</h3>
            <div v-if="history.length === 0" class="no-history">생성된 번호가 없습니다.</div>
            <ul v-else class="history-list">
                <li v-for="(entry, index) in history.slice().reverse()" :key="index" class="history-item">
                    <span class="timestamp">{{ formatTimestamp(entry.timestamp) }}</span>
                    <div class="number-display">
                        <div v-for="number in entry.numbers" :key="number" class="number-ball" :class="getNumberColorClass(number)">
                            {{ number }}
                        </div>
                    </div>
                </li>
            </ul>
        </div>

        <div class="frequency-section">
            <h3>번호 빈도</h3>
            <div v-if="sortedFrequency.length === 0" class="no-history">데이터가 없습니다.</div>
            <ul v-else class="frequency-list">
                <li v-for="item in sortedFrequency" :key="item.number" class="frequency-item">
                    <div class="number-ball" :class="getNumberColorClass(item.number)">{{ item.number }}</div>
                    <div class="bar-container">
                        <div class="bar" :style="{ width: (item.count / (sortedFrequency[0]?.count || 1)) * 100 + '%' }"></div>
                    </div>
                    <span class="count">{{ item.count }}번</span>
                </li>
            </ul>
        </div>
    </div>
    <button @click="goBack" class="back-button">뒤로가기</button>
  </div>
</template>

<style scoped>
.statistics-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  width: 90%;
  max-width: 1200px;
  background-color: #e0e5ec;
  border-radius: 20px;
  box-shadow: 9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff;
}

h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #4a5568;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 1px #fff, -1px -1px 1px #a3b1c6;
}

.stats-container {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 2rem;
}

.history-section, .frequency-section {
    width: 100%;
    box-sizing: border-box;
    background-color: #e0e5ec;
    border-radius: 15px;
    padding: 1.5rem;
    box-shadow: inset 5px 5px 10px #a3b1c6, inset -5px -5px 10px #ffffff;
    max-height: 60vh;
    overflow-y: auto;
}

h3 {
  font-size: 1.8rem;
  font-weight: 600;
  color: #5a6a85;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #c8d0e0;
}

.no-history {
    text-align: center;
    color: #8c9aaf;
    font-size: 1.1rem;
    padding: 3rem 0;
}

.history-list, .frequency-list {
    list-style: none;
    padding: 0;
}

.history-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    padding: 1rem;
    margin-bottom: 1rem;
    background-color: #e0e5ec;
    border-radius: 10px;
    box-shadow: 5px 5px 10px #a3b1c6, -5px -5px 10px #ffffff;
}

.timestamp {
    font-size: 0.9rem;
    color: #8c9aaf;
}

.number-display {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.number-ball {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: bold;
  color: white;
}

.frequency-item {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
}

.frequency-item .number-ball {
    margin-right: 1rem;
}

.bar-container {
    flex-grow: 1;
    height: 20px;
    background-color: #c8d0e0;
    border-radius: 10px;
    box-shadow: inset 2px 2px 4px #a3b1c6, inset -2px -2px 4px #ffffff;
    overflow: hidden;
}

.bar {
    height: 100%;
    background-color: #42b983;
    border-radius: 10px;
    transition: width 0.3s ease-in-out;
}

.count {
    font-size: 1rem;
    font-weight: bold;
    color: #5a6a85;
    margin-left: 1rem;
    min-width: 50px;
    text-align: right;
}

.back-button {
  margin-top: 2rem;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 10px;
  background-color: #e0e5ec;
  color: #4a5568;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  box-shadow: 5px 5px 10px #a3b1c6, -5px -5px 10px #ffffff;
  width: 100%;
  max-width: 300px;
}

.back-button:hover { color: #2d3748; }
.back-button:active { box-shadow: inset 2px 2px 5px #a3b1c6, inset -2px -2px 5px #ffffff; }

.yellow-ball { background-color: #fbc400; color: #4a5568;}
.blue-ball { background-color: #69c8f2; }
.red-ball { background-color: #ff7272; }
.black-ball { background-color: #4a5568; }
.green-ball { background-color: #b0d840; }


@media (min-width: 992px) {
    .stats-container {
        flex-direction: row;
    }
    .history-section, .frequency-section {
        width: 50%;
    }
    .history-item {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
    }
    .number-ball {
        width: 35px;
        height: 35px;
        font-size: 1rem;
    }
    .back-button {
        width: auto;
        max-width: none;
        padding: 0.8rem 2.5rem;
    }
}
</style>
