<script setup>
import { ref, onMounted } from 'vue';
import { useLottoStore } from '../stores/lotto';

const emit = defineEmits(['back']);
const lottoStore = useLottoStore();

const lottoNumbers = ref([]);

const generateNumbers = () => {
  const numbers = new Set();
  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * 45) + 1);
  }
  lottoNumbers.value = Array.from(numbers).sort((a, b) => a - b);
  lottoStore.addHistory(lottoNumbers.value);
};

const getNumberColorClass = (number) => {
  if (number <= 10) return 'yellow-ball';
  if (number <= 20) return 'blue-ball';
  if (number <= 30) return 'red-ball';
  if (number <= 40) return 'black-ball';
  return 'green-ball';
};

onMounted(() => {
  generateNumbers();
});

const goBack = () => {
  emit('back');
};
</script>

<template>
  <div class="lotto-generator">
    <h2>생성된 로또 번호</h2>
    <div class="number-container">
      <div v-for="number in lottoNumbers" :key="number" class="number-ball" :class="getNumberColorClass(number)">
        {{ number }}
      </div>
    </div>
    <div class="button-row">
      <button @click="generateNumbers" class="regenerate-button">다시 생성</button>
      <button @click="goBack" class="back-button">뒤로가기</button>
    </div>
  </div>
</template>

<style scoped>
.lotto-generator {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  box-sizing: border-box;
  width: 90%;
  max-width: 600px;
  background-color: #e0e5ec;
  border-radius: 20px;
  box-shadow: 9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff;
}

h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #4a5568;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 1px #fff, -1px -1px 1px #a3b1c6;
  text-align: center;
}

.number-container {
  display: flex;
  gap: 1rem;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  justify-content: center;
}

.number-ball {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
}

.yellow-ball { background-color: #fbc400; color: #4a5568;}
.blue-ball { background-color: #69c8f2; }
.red-ball { background-color: #ff7272; }
.black-ball { background-color: #4a5568; }
.green-ball { background-color: #b0d840; }

.button-row {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 300px;
}

.regenerate-button, .back-button {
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
}

.regenerate-button:hover, .back-button:hover {
  color: #2d3748;
}

.regenerate-button:active, .back-button:active {
  box-shadow: inset 2px 2px 5px #a3b1c6, inset -2px -2px 5px #ffffff;
}


@media (min-width: 768px) {
    .button-row {
        flex-direction: row;
        gap: 1.5rem;
    }

    .regenerate-button, .back-button {
        width: auto;
        padding: 0.8rem 2rem;
    }
}

@media (max-width: 480px) {
  h2 {
    font-size: 1.5rem;
  }
  .number-ball {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }
  .number-container {
    gap: 0.5rem;
  }
}

</style>
