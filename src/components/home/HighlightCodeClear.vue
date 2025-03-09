<template>
  <div class="hljs-containerClear">
    <div class="biaotiClear">{{ biaoti }}</div>
    <pre :style="preStyleClear" ref="preElement">
      <code ref="codeBlock" :class="languageClass"><slot /></code>
    </pre>
  </div>
</template>

<script>
import hljs from 'highlight.js';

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
      lineHeight: 200, // approximate line height for calculation
      maxExpandedLines: 30 // When expanded, show up to 30 lines
    };
  },
  computed: {
    languageClass() {
      return `language-${this.language}`;
    },
    preStyleClear() {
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
  },

  methods: {
    toggleCode() {
      this.isExpanded = !this.isExpanded;
    },

    adjustCodeIndentation(code) {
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


.hljs-containerClear {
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

.biaotiClear {
  position: absolute;
  top: 13px; /* Align with the pseudo element */
  left: 15px; /* Give space for the color circles */
  font-size: 20px;
  font-weight: bold;
}

::-webkit-scrollbar-button {
  display: none;
}

pre {
  top :5px;
  margin:0 5px;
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
  border-radius: 0 5px; /* 这里设置圆角半径 */
}
</style>
