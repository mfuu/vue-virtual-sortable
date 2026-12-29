<template>
  <section class="chat">
    <header class="chat-header">
      <div>
        <h3>Virtual chat room</h3>
        <p>{{ messages.length }} messages rendered by a virtual list</p>
      </div>
      <span class="status" :class="{ busy: loadingHistory }">
        {{ loadingHistory ? 'Loading…' : 'Online' }}
      </span>
    </header>

    <div ref="scroller" class="chat-list">
      <virtual-list
        ref="virtualList"
        v-model="messages"
        data-key="id"
        :scroller="scroller"
        :keeps="20"
        :disabled="true"
        :keep-offset="true"
        class="chat-content"
        @top="loadHistory"
      >
        <template v-slot:item="{ item }">
          <div class="chat-row" :class="{ mine: item.from === 'me' }">
            <div class="avatar">{{ item.name.charAt(0) }}</div>
            <div class="bubble">
              <div class="meta">
                <span>{{ item.name }}</span>
                <time>{{ item.time }}</time>
              </div>
              <p>{{ item.text }}</p>
            </div>
          </div>
        </template>
      </virtual-list>

      <div class="history-hint">
        {{ loadingHistory ? 'Loading earlier messages…' : hint }}
      </div>
    </div>

    <form class="composer" @submit.prevent="send">
      <input v-model="draft" placeholder="Type a message…" autocomplete="off" />
      <button type="submit" :disabled="!draft.trim()">Send</button>
    </form>
  </section>
</template>

<script>
import { getSentences } from '../public/sentence';

export default {
  name: 'ChatroomDemo',
  data() {
    return {
      messages: [],
      draft: '',
      loadingHistory: false,
      scroller: null,
      sequence: 0,
      oldestMinutesAgo: 0,
      names: ['Alice', 'Ben', 'Carol', 'Dave', 'Erin'],
    };
  },
  computed: {
    hint() {
      return this.oldestMinutesAgo < 300
        ? 'Scroll up to load earlier messages'
        : 'Beginning of the conversation';
    },
  },
  mounted() {
    this.scroller = this.$refs.scroller;
    this.oldestMinutesAgo = 80;
    this.messages = this.buildHistory(80, this.oldestMinutesAgo);
    this.scrollToBottomSoon();
  },
  methods: {
    loadHistory() {
      if (this.loadingHistory || this.oldestMinutesAgo >= 300) {
        return;
      }

      this.loadingHistory = true;

      setTimeout(() => {
        const nextOldest = this.oldestMinutesAgo + 20;
        const older = this.buildHistory(20, nextOldest);
        this.oldestMinutesAgo = nextOldest;
        this.messages = [...older, ...this.messages];
        this.loadingHistory = false;
      }, 500);
    },
    send() {
      const text = this.draft.trim();
      if (!text) {
        return;
      }

      this.messages = [...this.messages, this.createMessage(text, 'me', 0)];
      this.draft = '';
      this.scrollToBottomSoon();

      setTimeout(() => {
        const reply = getSentences(1, 2);
        this.messages = [...this.messages, this.createMessage(reply, 'them', 0)];
        this.scrollToBottomSoon();
      }, 700);
    },
    buildHistory(count, startMinutesAgo) {
      const result = [];

      for (let i = 0; i < count; i++) {
        const from = (startMinutesAgo - i) % 4 === 0 ? 'me' : 'them';
        const text = getSentences(1, 3);
        result.push(this.createMessage(text, from, startMinutesAgo - i));
      }

      return result;
    },
    createMessage(text, from, minutesAgo) {
      const time = new Date(Date.now() - minutesAgo * 60000).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });

      return {
        id: `chat-${this.sequence++}`,
        from,
        name: from === 'me' ? 'Me' : this.names[this.sequence % this.names.length],
        text,
        time,
      };
    },
    scrollToBottomSoon() {
      setTimeout(() => this.$refs.virtualList && this.$refs.virtualList.scrollToBottom());
    },
  },
};
</script>

<style scoped>
.chat {
  max-width: 720px;
  border: 1px solid var(--docs-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--docs-bg);
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--docs-border);
  background: var(--docs-bg-subtle);
}

.chat-header h3 {
  margin: 0;
  font-size: 16px;
}

.chat-header p {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--docs-text-muted);
}

.status {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  white-space: nowrap;
  color: var(--docs-accent);
  background: var(--docs-code-bg);
}

.status.busy {
  color: var(--docs-text-muted);
}

.chat-list {
  height: 500px;
  overflow: hidden auto;
  background: var(--docs-bg);
}

.chat-row {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding: 8px 20px;
}

.chat-row.mine {
  flex-direction: row-reverse;
}

.avatar {
  flex: 0 0 32px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 13px;
  color: var(--docs-text);
  background: var(--docs-code-bg);
}

.mine .avatar {
  color: var(--docs-bg);
  background: var(--docs-accent);
}

.bubble {
  max-width: 75%;
  padding: 10px 14px;
  border: 1px solid var(--docs-border);
  border-radius: 14px;
  background: var(--docs-bg-subtle);
}

.bubble p {
  margin: 4px 0 0;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.mine .bubble {
  color: var(--docs-bg);
  border-color: transparent;
  background: var(--docs-accent);
}

.meta {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  line-height: 16px;
  color: var(--docs-text-muted);
}

.mine .meta {
  color: var(--docs-bg);
}

.history-hint {
  position: sticky;
  bottom: 0;
  padding: 8px 20px;
  border-top: 1px solid var(--docs-border);
  font-size: 12px;
  text-align: center;
  color: var(--docs-text-muted);
  background: var(--docs-bg);
}

.composer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border-top: 1px solid var(--docs-border);
  background: var(--docs-bg-subtle);
}

.composer input {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--docs-border);
  border-radius: 8px;
  outline: none;
  font: inherit;
  color: var(--docs-text);
  background: var(--docs-bg);
}

.composer button {
  height: 38px;
  padding: 0 18px;
  border: 0;
  border-radius: 8px;
  font: inherit;
  font-weight: 600;
  color: var(--docs-bg);
  background: var(--docs-accent);
  cursor: pointer;
}

.composer button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
