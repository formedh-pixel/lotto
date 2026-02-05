<script setup>
import { ref } from 'vue';
import { useLottoStore } from '../stores/lotto';

const emit = defineEmits(['back']);
const lottoStore = useLottoStore();

const numbers = Array.from({ length: 45 }, (_, i) => i + 1);
const selectedNumbers = ref([]);
const finalNumbers = ref([]);

const getNumberColorClass = (number) => {
  if (number <= 10) return 'yellow-ball';
  if (number <= 20) return 'blue-ball';
  if (number <= 30) return 'red-ball';
  if (number <= 40) return 'black-ball';
  return 'green-ball';
};

const toggleNumber = (number) => {
  if (finalNumbers.value.length > 0) return;

  const index = selectedNumbers.value.indexOf(number);
  if (index > -1) {
    selectedNumbers.value.splice(index, 1);
  } else if (selectedNumbers.value.length < 6) {
    selectedNumbers.value.push(number);
  }
};

const isSelected = (number) => {
  return selectedNumbers.value.includes(number);
};

const generateRest = () => {
  if (selectedNumbers.value.length === 0) {
    const numbers = new Set();
    while (numbers.size < 6) {
      numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    finalNumbers.value = Array.from(numbers).sort((a, b) => a - b);
  } else {
    const remainingNumbers = new Set(selectedNumbers.value);
    while (remainingNumbers.size < 6) {
      const randomNumber = Math.floor(Math.random() * 45) + 1;
      if (!remainingNumbers.has(randomNumber)) {
        remainingNumbers.add(randomNumber);
      }
    }
    finalNumbers.value = Array.from(remainingNumbers).sort((a, b) => a - b);
  }
  lottoStore.addHistory(finalNumbers.value);
};

const reset = () => {
  selectedNumbers.value = [];
  finalNumbers.value = [];
}

const goBack = () => {
  emit('back');
};
</script>

<template>
  <div class="manual-auto-generator">
    <h2>수동+자동 번호 선택</h2>
    <div v-if="finalNumbers.length === 0" class="number-grid">
      <button
        v-for="number in numbers"
        :key="number"
        class="number-button"
        :class="{ selected: isSelected(number) }"
        @click="toggleNumber(number)"
      >
        {{ number }}
      </button>
    </div>
    <div v-else class="final-numbers-container">
      <h3>최종 선택 번호</h3>
      <div class="final-number-display">
        <div v-for="number in finalNumbers" :key="number" class="number-ball" :class="getNumberColorClass(number)">
          {{ number }}
        </div>
      </div>
    </div>
    <div class="button-row">
        <button v-if="finalNumbers.length === 0" @click="generateRest">자동 선택</button>
        <button v-else @click="reset">다시 선택</button>
        <button @click="goBack">뒤로가기</button>
    </div>
  </div>
</template>

<style scoped>
.manual-auto-generator {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 1rem;
  box-sizing: border-box;
  width: 90%;
  max-width: 600px;
  background-color: #e0e5ec;
  border-radius: 20px;
  box-shadow: 9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff;
}

h2, h3 {
  font-weight: 700;
  color: #4a5568;
  text-shadow: 1px 1px 1px #fff, -1px -1px 1px #a3b1c6;
  margin-bottom: 1.5rem;
  text-align: center;
}

h2 { font-size: 1.8rem; }
h3 { font-size: 1.5rem; }

.number-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(35px, 1fr));
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  width: 100%;
}

.number-button {
  width: 100%;
  padding: 0.5rem 0;
  border: none;
  border-radius: 8px;
  background-color: #e0e5ec;
  color: #4a5568;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  box-shadow: 3px 3px 6px #a3b1c6, -3px -3px 6px #ffffff;
}

.number-button.selected {
  background-color: #42b983;
  color: white;
  box-shadow: inset 2px 2px 5px #36a374, inset -2px -2px 5px #4dcf92;
}

.final-numbers-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.5rem;
}

.final-number-display {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.number-ball {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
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

.button-row button {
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

.button-row button:hover {
  color: #2d3748;
}

.button-row button:active {
  box-shadow: inset 2px 2px 5px #a3b1c6, inset -2px -2px 5px #ffffff;
}

@media (min-width: 768px) {
    h2 { font-size: 2rem; }

    .number-grid {
        grid-template-columns: repeat(9, 1fr);
    }

    .number-button {
        width: 40px;
        height: 40px;
    }

    .final-number-display {
        gap: 1rem;
    }

    .number-ball {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
    }
    
    .button-row {
        flex-direction: row;
        gap: 1.5rem;
    }

    .button-row button {
        width: auto;
        padding: 0.8rem 2rem;
    }
}
</style>
