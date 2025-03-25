<template>
  <div class="hljs-container">
    <div class="biaoti">{{ biaoti }}</div>
    <button @click="toggleCode" class="toggle-button">{{ isExpanded ? '收起' : '展开' }}</button>
    <button @click="copyCode" class="copy-button">复制</button>
    <pre :style="preStyle" ref="preElement">
      <code ref="codeBlock" :class="languageClass"><slot /></code>
    </pre>
  </div>
</template>

<script>
import hljs from 'highlight.js';
import Clipboard from 'clipboard';

export default {
  props: {
    language: {
      type: String,
      default: 'plaintext'
    },
    biaoti:String
  },

  data() {
    return {
      isExpanded: false, // Start in collapsed state
      lineHeight: 20, // approximate line height for calculation
      initialLines: 50,
      maxExpandedLines: 90 // When expanded, show up to 30 lines
    };
  },
  computed: {
    languageClass() {
      return `language-${this.language}`;
    },
    preStyle() {
      // If expanded, set max height to accommodate 30 lines; otherwise, limit to initialLines
      const maxHeight = this.isExpanded
          ? `${this.lineHeight * this.maxExpandedLines}px`
          : `${this.lineHeight * this.initialLines}px`;
      return { maxHeight: maxHeight, overflowY: 'auto', overflowX: 'hidden' };
    }
  },
  mounted() {
    const codeBlock = this.$refs.codeBlock;
    codeBlock.textContent = this.adjustCodeIndentation(codeBlock.textContent);
    hljs.highlightElement(codeBlock);
    this.clipboard = new Clipboard(this.$el.querySelector('.copy-button'), {
      text: () => this.$refs.codeBlock.textContent
    });
    this.clipboard.on('success', () => {
      alert('已复制');
    });
  },
  beforeUnmount() {
    this.clipboard.destroy();
  },
  methods: {
    toggleCode() {
      this.isExpanded = !this.isExpanded;
    },
    copyCode() {
      // Clipboard.js handles the copy action
    },
    removeLeadingWhitespace(codeBlock) {
      // Remove leading whitespace and empty lines
      let codeContent = codeBlock.textContent;
      codeContent = codeContent.replace(/^\s*[\r\n]/, ''); // Remove leading newline
      codeBlock.textContent = codeContent;
    },    adjustCodeIndentation(code) {
      // Split lines
      const lines = code.split('\n');

      // Remove empty lines at the start
      while (lines.length > 0 && lines[0].trim() === '') {
        lines.shift();
      }

      if (lines.length === 0) return code; // just in case all lines are stripped

      // Determine the indentation of the first line that has text
      const leadingWhitespaceOnFirstLine = lines[0].match(/^\s*/)[0].length;

      // Remove calculated leading whitespace from each line
      const adjustedLines = lines.map(line =>
          line.slice(leadingWhitespaceOnFirstLine)
      );

      // Join lines back to a single string
      return adjustedLines.join('\n');
    }
  }
};
</script>

<style>


.hljs-container {
  top: 8px;
  position: relative;
  display: block;
  width: 90%;
  padding: 40px 5px 2px;
  overflow-x: hidden;
  line-height: 24px;
  text-align: left;
  background: #ffffff;
  box-shadow: 0 10px 30px 0 rgba(73, 69, 69, 0.4);
  border-radius: 10px; /* 这里设置圆角半径 */
  margin: 10px 10px;
}

.biaoti {
  position: absolute;
  top: 10px; /* Align with the pseudo element */
  left: 85px; /* Give space for the color circles */
  font-size: 20px;
  font-weight: bold;
}

.hljs-container::before {
  position: absolute;
  top: 20px;
  left: 15px;
  width: 12px;
  height: 12px;
  overflow: visible;
  font-weight: 700;
  font-size: 16px;
  line-height: 12px;
  white-space: nowrap;
  text-indent: 75px;
  background-color: #fc625d;
  border-radius: 16px;
  box-shadow: 20px 0 #fdbc40, 40px 0 #35cd4b;
  content: attr(codetype);
}

::-webkit-scrollbar-button {
  display: none;
}

.toggle-button,
.copy-button {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 10;
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  padding: 5px 10px;
  font-size: 12px;
  transition: background-color 0.3s ease;
}

.toggle-button:hover,
.copy-button:hover {
  background-color: #0056b3;
}

.toggle-button {
  right: 70px; /* Adjust to avoid overlap */
}

pre {
  top :5px;
  margin:0 10px 10px 10px;
  padding: -10px 5px 10px 0;
  background-color: #ffffff; /* 将背景改为白色 */
  border-radius: 0 10px; /* 这里设置圆角半径 */
}

/* Override styles to ensure line wrapping */
code {
  display: block;
  white-space: pre-wrap !important;
  word-wrap: break-word;
  overflow: hidden;
}
</style>
