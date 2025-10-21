// 示例：页面切换功能
function showPage(page) {
  document.querySelectorAll('div').forEach(div => div.style.display = 'none');
  document.querySelector(`#${page}`).style.display = 'block';
}

// 滚动检测功能
function setupScrollDetection() {
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop) {
      // 向下滚动
      document.body.classList.add('scrolling-down');
      document.body.classList.remove('scrolling-up');
    } else {
      // 向上滚动
      document.body.classList.add('scrolling-up');
      document.body.classList.remove('scrolling-down');
    }
    
    lastScrollTop = scrollTop;
  });
}

// 动画功能
function setupAnimations() {
  // 淡入动画
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);
  
  // 观察所有需要动画的元素
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// React 示例功能（模拟）
function setupReactExample() {
  // 简单的状态管理示例
  let state = { count: 0 };
  
  function setState(newState) {
    state = { ...state, ...newState };
    render();
  }
  
  function render() {
    const counterElement = document.getElementById('react-counter');
    if (counterElement) {
      counterElement.innerHTML = `
        <div class="react-example">
          <h3>React 状态管理示例</h3>
          <p>计数: ${state.count}</p>
          <button onclick="increment()">增加</button>
          <button onclick="decrement()">减少</button>
        </div>
      `;
    }
  }
  
  window.increment = () => setState({ count: state.count + 1 });
  window.decrement = () => setState({ count: state.count - 1 });
  
  // 初始渲染
  render();
}

// 页面加载完成后初始化所有功能
document.addEventListener('DOMContentLoaded', () => {
  // 页面切换功能
  document.querySelectorAll('button[data-page]').forEach(button => {
    button.onclick = () => showPage(button.dataset.page);
  });
  
  // 设置滚动检测
  setupScrollDetection();
  
  // 设置动画
  setupAnimations();
  
  // 设置React示例
  setupReactExample();
  
  console.log('CS50 Web 笔记页面已加载完成！');
});