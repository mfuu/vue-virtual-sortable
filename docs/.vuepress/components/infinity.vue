<template>
  <virtual-list
    v-model="list"
    data-key="id"
    handle=".handle"
    class="infinity-list"
    chosen-class="chosen"
    @bottom="bottomLoading"
  >
    <template v-slot:item="{ item, index, key }">
      <div class="list-item">
        <div class="item-title">
          <span class="index">#{{ item.index }}</span>
          <span class="handle">☰</span>
        </div>
        <p>{{ item.desc }}</p>
      </div>
    </template>
    <template v-slot:footer>
      <div class="footer">
        <div class="loading"></div>
      </div>
    </template>
  </virtual-list>
</template>

<script>
import { getPageData } from '../public/sentence';
export default {
  data() {
    return {
      list: getPageData(50, 0),
    };
  },
  methods: {
    bottomLoading() {
      setTimeout(() => {
        const index = this.list.length;
        const loadedList = getPageData(10, index);
        this.list.push(...loadedList);
      }, 1000);
    }
  }
};
</script>

<style scoped>
.infinity-list {
  height: 500px;
  padding: 5px;
}

.list-item {
  position: relative;
  border-radius: 5px;
  box-shadow: 0px 2px 10px -5px var(--docs-list-item-border);
  padding: 16px;
}

.item-title {
  display: flex;
  justify-content: space-between;
}

.index {
  float: left;
}

.handle {
  cursor: grab;
  text-align: right;
}

.chosen {
  box-shadow: 0px 0px 0px 2px var(--docs-chosen);
}

.footer {
  height: 50px;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.loading {
  position: relative;
  width: 30px;
  height: 30px;
  border: 2px solid var(--docs-loading);
  border-top-color: var(--docs-loading-track);
  border-right-color: var(--docs-loading-track);
  border-bottom-color: var(--docs-loading-track);
  border-radius: 100%;

  animation: circle infinite 0.75s linear;
}

@keyframes circle {
  0% {
    transform: rotate(0);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
