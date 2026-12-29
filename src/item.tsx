import Vue from 'vue';
import { ListItemProps } from './props';

const Item = Vue.component('virtual-list-item', {
  props: ListItemProps,
  data() {
    return {
      sizeObserver: null,
    };
  },
  mounted() {
    if (typeof ResizeObserver !== 'undefined') {
      this.sizeObserver = new ResizeObserver(() => {
        this.onSizeChange();
      });
      this.$el && this.sizeObserver.observe(this.$el);
    }
  },
  updated() {
    this.onSizeChange();
  },
  beforeDestroy() {
    if (this.sizeObserver) {
      this.sizeObserver.disconnect();
      this.sizeObserver = null;
    }
  },
  methods: {
    onSizeChange() {
      this.$emit('resized', this.itemKey, this.getCurrentSize());
    },
    getCurrentSize() {
      const sizeKey = this.isHorizontal ? 'offsetWidth' : 'offsetHeight';
      return this.$el ? this.$el[sizeKey] : 0;
    },
  },
  render() {
    return this.$slots.default;
  },
});

export default Item;
