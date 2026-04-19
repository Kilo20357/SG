Page({
  data: {
    statusBarHeight: 44,
    isDarkMode: false,
    showMenu: false,
    rotation: 0, 
    selectedIndex: 0,
    punchCount: 1,
    isProcessing: false,
    wheelTools: [
      { id: 'gpa', name: '绩点测算', icon: '🧮' },
      { id: 'punch', name: '早起打卡', icon: '☀️' },
      { id: 'focus', name: '专注实验', icon: '🧪' },
      { id: 'calendar', name: '校历查询', icon: '📅' },
      { id: 'time', name: '作息时间', icon: '⏰' },
      { id: 'doctor', name: '一键校医', icon: '🏥' }
    ]
  },

  onLoad() {
    const info = wx.getWindowInfo();
    this.setData({ statusBarHeight: info.statusBarHeight });
  },

  toggleTheme() {
    this.setData({ isDarkMode: !this.data.isDarkMode });
    wx.vibrateShort({ type: 'light' });
  },

  toggleMenu() {
    this.setData({ showMenu: !this.data.showMenu, rotation: 0, selectedIndex: 0 });
  },

  // 触摸开始
  touchStart(e) {
    this.startY = e.touches[0].clientY;
    this.startRotation = this.data.rotation;
  },

  // 触摸移动：计算旋转和当前选中的索引
  touchMove(e) {
    const diff = e.touches[0].clientY - this.startY;
    let r = this.startRotation + diff * 0.5; 
    const step = 360 / this.data.wheelTools.length;
    
    // 计算索引（取模确保循环）
    let idx = Math.round(r / -step) % this.data.wheelTools.length;
    if (idx < 0) idx += this.data.wheelTools.length;

    this.setData({ rotation: r, selectedIndex: idx });
  },

  // 触摸结束：吸附到最近的刻度
  touchEnd() {
    const step = 360 / this.data.wheelTools.length;
    const finalRotation = Math.round(this.data.rotation / step) * step;
    this.setData({ rotation: finalRotation });
    wx.vibrateShort({ type: 'light' });
  },

  // 确认功能执行
  confirmSelect() {
    if (this.data.isProcessing) return;
    const tool = this.data.wheelTools[this.data.selectedIndex];
    this.toggleMenu();

    switch(tool.id) {
      case 'punch': this.executePunch(); break;
      default: 
        wx.showModal({ title: tool.name, content: '功能已唤醒，正在进入...', showCancel: false });
    }
  },

  executePunch() {
    this.setData({ isProcessing: true });
    wx.showLoading({ title: '处理中...' });
    setTimeout(() => {
      this.setData({ punchCount: this.data.punchCount + 1, isProcessing: false });
      wx.hideLoading();
      wx.showToast({ title: '打卡成功', icon: 'success' });
    }, 600);
  }
})