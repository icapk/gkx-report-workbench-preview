(() => {
  'use strict';
  window.GkxQR2Data = {
    rules: window.GkxWritingGoal.rules,
    rounds: ['初审', '首次复查', '第二次复查'],
    tabs: {summary:'审查总览', issues:'问题清单', history:'逐轮记录'},
    status: {incomplete:'审查未完成', reviewing:'审查中', continuing:'续写中', rewriting:'退回修改', passed:'质审通过', failed:'质审未通过'}
  };
})();
