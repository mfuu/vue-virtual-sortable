<template>
  <div>
    <div class="oprations">
      <button @click="scrollToIndex">
        scroll to index:
        <input v-model="index" type="number" @click="stopPropagation" />
        align:
        <select v-model="align" @click="stopPropagation">
          <option value="top">top</option>
          <option value="bottom">bottom</option>
          <option value="auto">auto</option>
        </select>
      </button>
      <button @click="scrollToOffset">
        scroll to offset:
        <input v-model="offset" type="number" @click="stopPropagation" />
      </button>
    </div>
    <virtual-list
      ref="virtualRef"
      v-model="list"
      data-key="id"
      handle=".handle"
      chosen-class="chosen"
      class="scrollto-list"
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
    </virtual-list>
  </div>
</template>

<script>
import { getPageData } from '../public/sentence';
export default {
  data() {
    return {
      index: 20,
      align: 'top',
      offset: 5000,
      list: getPageData(1000, 0),
    };
  },
  methods: {
    stopPropagation(e) {
      e.stopPropagation()
    },
    scrollToIndex() {
      this.$refs.virtualRef.scrollToIndex(this.index, this.align);
    },
    scrollToOffset() {
      this.$refs.virtualRef.scrollToOffset(this.offset);
    }
  }
};
</script>

<style scoped>
.oprations {
  padding: 10px 0;
}

.scrollto-list {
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

input {
  width: 55px;
  border: 1px solid var(--docs-border);
  border-radius: 2px;
  color: var(--docs-text);
  background: var(--docs-bg);
}

input:hover,
input:active,
input:focus-visible {
  border: 1px solid var(--docs-drop-border);
  outline-width: 0;
}

button {
  display: inline-block;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  background: var(--docs-bg);
  border: 1px solid var(--docs-border);
  color: var(--docs-text);
  -webkit-appearance: none;
  text-align: center;
  box-sizing: border-box;
  outline: none;
  margin: 0;
  transition: 0.1s;
  font-weight: 500;
  -moz-user-select: none;
  -webkit-user-select: none;
  -ms-user-select: none;
  padding: 12px 20px;
  font-size: 14px;
  border-radius: 4px;
}

button:hover {
  color: var(--docs-accent);
  border-color: var(--docs-drop-border);
  background-color: var(--docs-bg-subtle);
}

button+button {
  margin-left: 8px;
}
</style>
