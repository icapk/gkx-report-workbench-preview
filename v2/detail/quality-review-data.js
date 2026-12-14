(() => {
  'use strict';
  window.GkxQR2Data = {
    rules: window.GkxWritingGoal.rules,
    rounds: ['初审', '首次复查', '第二次复查'],
    steps: ['初审', '修改1', '复查1', '修改2', '复查2', '交付'],
    tabs: {summary:'审查总览', issues:'问题清单', history:'逐轮记录', delivery:'交付文件'},
    status: {reviewing:'审查中', continuing:'续写中', rewriting:'修改中', passed:'质审通过', failed:'质审未通过'}
  };
})();
