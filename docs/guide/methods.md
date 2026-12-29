# Methods

Methods are exposed through a template ref.

```vue
<template>
  <VirtualList
    ref="listRef"
    v-model="list"
    data-key="id"
    handle=".handle"
    style="height: 500px;"
  >
    <template slot="item" slot-scope="{ item, index, key }">
      <div>
        <span class="handle">{{ item.id }}</span>
        <p>{{ item.text }}</p>
      </div>
    </template>
  </VirtualList>

  <button @click="scrollToBottom">Scroll to bottom</button>
</template>

<script>
import VirtualList from 'vue-virtual-sortable';

export default {
  name: 'root',
  components: { VirtualList },
  data () {
    return {
      list: [
        { id: '1', text: 'abc' },
        { id: '2', text: 'def' },
      ];
    }
  },
  methods: {
    scrollToBottom() {
      this.$refs.virtualRef.scrollToBottom();
    }
  }
}
</script>
```

## `getSize(key)`

Get the size of the current item by unique key value.

## `getOffset()`

Get the current scroll offset.

## `getClientSize()`

Get the scrollable element client viewport size (`offsetWidth` or `offsetHeight`).

## `getScrollSize()`

Get all scroll size (`scrollHeight` or `scrollWidth`).

## `scrollToTop()`

Scroll to the top of the list.

## `scrollToBottom()`

Scroll to the bottom of the list.

## `scrollToKey(key, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `dataKey` position.

## `scrollToIndex(index, align?: 'top' | 'bottom' | 'auto')`

Scroll to the specified `index` position.

## `scrollToOffset(offset)`

Scroll to the specified offset.
