<script setup>
import { ref } from 'vue';
import LottoGenerator from './components/LottoGenerator.vue';
import ManualAutoGenerator from './components/ManualAutoGenerator.vue';
import Statistics from './components/Statistics.vue';

const currentView = ref('main'); // 'main', 'lotto', 'manual', or 'stats'

const goBack = () => {
  currentView.value = 'main';
};

</script>

<template>
  <div id="app">
    <LottoGenerator v-if="currentView === 'lotto'" @back="goBack" />
    <ManualAutoGenerator v-else-if="currentView === 'manual'" @back="goBack" />
    <Statistics v-else-if="currentView === 'stats'" @back="goBack" />
    <template v-else>
      <header>
        <h1>로또 생성기</h1>
        <p>예아뜨 부자 되기 플젝</p>
      </header>

      <main>
        <div class="button-group">
          <button @click="currentView = 'lotto'">입장</button>
          <button @click="currentView = 'manual'">수동+자동</button>
          <button @click="currentView = 'stats'">통계</button>
        </div>
      </main>

      <footer>
        <p>Made with ❤️ by 엄사장님 꼬봉이~</p>
      </footer>
    </template>
  </div>
</template>

<style scoped>
#app {
  background-color: #e0e5ec;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  padding: 2rem 1rem;
  box-sizing: border-box;
}

header {
  text-align: center;
  margin-bottom: 2rem;
}

h1 {
  font-size: 3.5rem;
  font-weight: 900;
  color: #4a5568;
  text-shadow: 1px 1px 1px #fff, -1px -1px 1px #a3b1c6;
}

p {
  font-size: 1.2rem;
  color: #555;
  margin-top: 0.5rem;
}

main {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-grow: 1;
    width: 100%;
}

.button-group {
  display: flex;
  flex-direction: column; 
  justify-content: center;
  gap: 1.5rem; 
  width: 100%;
  max-width: 350px;
}

button {
  padding: 1rem 2rem; 
  border: none;
  border-radius: 10px;
  background-color: #e0e5ec;
  color: #4a5568;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  box-shadow: 5px 5px 10px #a3b1c6, -5px -5px 10px #ffffff;
  width: 100%; 
}

button:hover {
  color: #2d3748;
}

button:active {
  box-shadow: inset 2px 2px 5px #a3b1c6, inset -2px -2px 5px #ffffff;
  font-size: 1.05rem;
}

footer {
  margin-top: 3rem;
  text-align: center;
}

footer p {
  display: inline-block;
  padding: 0.6rem 1.5rem;
  background-color: #e0e5ec;
  border-radius: 12px;
  box-shadow: inset 4px 4px 8px #a3b1c6, inset -4px -4px 8px #ffffff;
  color: #8c9aaf;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}


@media (min-width: 768px) {
  h1 {
    font-size: 3.5rem;
  }

  p {
    font-size: 1.2rem;
  }

  button {
    padding: 1rem 2.5rem;
    font-size: 1.1rem;
  }
}


@media (max-width: 480px) {
  h1 {
    font-size: 2.5rem; 
  }

  p {
    font-size: 1rem;
  }

  .button-group {
    gap: 1rem;
  }

  button {
    padding: 0.9rem 1.5rem;
    font-size: 1rem;
  }
}
</style>
