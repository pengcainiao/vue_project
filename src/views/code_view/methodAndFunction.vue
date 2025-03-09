<template>
  <div class="layout">
    <div class="main-content">
      <h1>方法(method)和函数(function)的差异</h1>
      <div>
        <h3>————————————————————————</h3>
        <h3>函数(Function)</h3>
        <a>定义：函数是 Go 语言中的一种代码块，可以多次调用。它不属于任何类型。</a>
        <HighlightCode language="golang" biaoti="语法">
          func FunctionName(parameters) returnType {
          // Function body
          }
        </HighlightCode>
        <HighlightCode language="golang" biaoti="使用:函数是独立的，可在包（package）级别被调用。">
          示例：
          func add(a int, b int) int {
          return a + b
          }
        </HighlightCode>
      </div>

      <div>
        <h3>————————————————————————</h3>
        <h3>方法(Method)</h3>
        <a>定义：方法是附加在某个特定类型上的函数。可以通过这个类型的实例来调用相关的方法。</a>
        <HighlightCode language="golang" biaoti="语法">
          // receiverType ReceiverName：这是方法的接收者部分，指定了该方法的关联类型和接收者变量名。
          func (receiverType ReceiverName) MethodName(parameters) returnType {
          // Method body
          }
        </HighlightCode>
        <HighlightCodeClear language="golang" biaoti="使用:方法给特定类型（包括结构体和自定义类型）添加了行为。">
          示例：
          type Rect struct {
            width, height int
          }

          func (r Rect) Area() int {
            return r.width * r.height
          }
        </HighlightCodeClear>
        <HighlightCodeClear language="text" biaoti="差异">
          1.接收者：
            方法有一个额外的接收者参数，表示调用该方法的实例，而函数则没有。
          2.调用方式：
            函数通过声明的名字直接调用。
            方法需要通过实例来调用，例如：instance.MethodName()。
          3.组织：
            函数是属于包的，而方法是与某个具体类型关联的。

          通过这两个概念的组合，Go 语言提供了面向对象编程的能力，使得程序更具组织性和可维护性。
        </HighlightCodeClear>
      </div>

    </div>
    <div class="sidebar">
      <Search></Search>
    </div>
  </div>
</template>

<script setup lang="ts">
import HighlightCode from '../../components/home/HighlightCode.vue';
import HighlightCodeClear from '../../components/home/HighlightCodeClear.vue';
import Search from '../../components/home/Search.vue';

// 示例代码字符串
</script>