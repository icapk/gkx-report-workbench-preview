// Local reading examples. Evidence is limited to the excerpts chosen in this
// discussion. No document lookup, model call or change to the editor happens here.
(() => {
  'use strict';
  const str = value => typeof value === 'string' ? value.trim() : '';
  const list = value => Array.isArray(value) ? value.filter(Boolean) : [];
  const angles = {challenge:'反例与风险', evidence:'证据支撑', decision:'执行条件'};
  const issueAngle = issue => /threshold/.test(issue?.check || '') ? 'decision' : 'evidence';
  const angleFor = opts => Object.hasOwn(angles,opts.angle) ? opts.angle :
    opts.issue ? issueAngle(opts.issue) :
    /执行|落地|行动|推进/.test(opts.focus) ? 'decision' :
    /证据|依据/.test(opts.focus) ? 'evidence' : 'challenge';
  function point(title,yes,missing,challenge,evidence,decision,edit='') {
    return {title,yes,missing,challenge,evidence,decision,edit};
  }
  // Each perspective asks a different question about the same passage.
  // [question, objection, response, verdict, conclusion]
  function battery(text,prompt) {
    const cost = /成本|价格|返工|良率|报废/.test(prompt);
    const customer = /客户|验收|退出|工况|安全/.test(prompt);
    const qualified = /目标工况|准入|退出条件|验收标准|已验证的范围|已被验证覆盖/.test(text);
    const pilot = /小批|试用|中试/.test(text);
    const massProd = /大规模|量产|商业化|投产|普及/.test(text) && !pilot;
    const missing = cost
      ? '同规格电芯各批次的投料量、一次合格量、返工与报废支出，以及按最终合格品计算的单位成本。'
      : customer ? '试用方确认的目标工况、对应的测试报告、验收记录和触发停用的异常清单。'
      : massProd ? '连续多批产线良率、关键材料供应链产能、单位电芯成本核算及车企装车耐久复验记录。'
      : '中试样品与试用产品的规格对照、目标工况测试记录，以及包含返工和报废的连续批次台账。';
    const core = /^完成中试验证的固态电池适合先做小批试用[。]?(?:是否扩大生产，还要看连续多批的良率、单位成本与可靠性。?)?$/.test(text);
    const edit = core
      ? '完成中试后，先核对试用产品的规格和目标工况是否落在已验证的范围内。符合条件的产品可进入小批试用。扩产另行评估，需对照连续批次的良率、合格品单位成本和可靠性记录。'
      : /^建议管理层先批准边界明确的小批验证计划，约定应用场景、验收标准与退出条件。待连续批次的质量记录、合格品成本和客户复验结果齐备，再单独审议扩产。?$/.test(text)
        ? '建议管理层先审议小批验证计划。企业和客户应在试用前约定适用场景、验收标准和退出条件。待连续批次的质量、合格品成本和客户复验结果可以相互核对后，再单独审议扩产。'
        : '';
    return point(massProd ? '规模化量产条件' : pilot ? '试用的准入条件' : '扩产的判断依据',
      qualified ? '原文已把规格、工况范围或退出条件限定清楚，不会让读者误判为可以无条件放行。'
        : massProd ? '部分企业已披露装车测试和中试线进展，为评估产业化时间表提供了前期参考。'
        : pilot ? '中试可以帮助筛选值得进一步验证的工艺。把下一步限定在小批试用，可以先观察使用中的问题，再决定是否扩大投入。'
        : '把扩产时点与连续生产表现挂钩，能让采购和投资决策参考同一套记录。',
      missing,
      [cost ? '交付样品都合格，单位成本就能降下来吗？' : massProd ? '单次装车或中试进展，能支撑如期大规模量产吗？' : qualified ? '试用样品达标，换一批产品还能沿用这次结果吗？' : '哪一种中试合格的产品仍应暂缓试用？',
        cost ? '如果出货前靠反复筛选剔除了不合格品，客户看到的合格率可能很高，返工和报废却会推高交付成本。'
          : massProd ? '从样品装车到大规模量产，还需跨越产线良率爬坡、硫化物/氧化物材料供应链稳定以及成本下降三道门槛，任何一环延期都会推迟量产节点。'
          : qualified ? '假设客户验收的是挑选过的样品，下一批改用常规生产流程，后续批次仍需按同等工况抽检复验。'
          : '假设中试在稳定温度下完成，客户却需要在温差较大的环境中反复使用。即使中试样品合格，目标工况下的表现仍然未知。',
        cost ? '可把返工和报废计入同一批次，再按最终合格数量重算单位成本。' : massProd ? '区分“小批装车示范”与“大规模商业化量产”，分别设定良率、成本和车规验证节点。' : '将客户准备使用的规格和工况逐项对照测试记录。超出验证范围的用途先补测，已覆盖的用途可以单独评审。',
        qualified && !cost && !massProd ? '可保留原有判断' : '建议补充条件',
        cost ? '保留交付合格的观察。成本判断应计入筛选损失，并使用同一批次的合格品数量。'
          : massProd ? '将时间判断限定为小批量示范节点，大规模量产需待连续批次良率与成本达标后再确认。'
          : qualified ? '原句已经写清规格和工况限定，不会误导成无条件试用，可放心保留在报告中。'
          : '把试用资格限定到已验证的规格和工况。试用结果能否推广，另看连续批次的表现。'],
      [cost ? '良率和单位成本能在同一批次上核对吗？' : '哪些记录能把样品表现和量产能力联系起来？',
        '即使一次装车测试成功，仍可能存在特殊选样。没有投料、返工和报废记录，就无法判断合格样品在整批中的占比。',
        '先用批次号关联生产记录和客户复验结果，再核对合格品成本与可靠性。单次试验可作为验证进展单独列示。',
        '量产依据待补', '现阶段可以讨论如何开展验证。要评价量产能力，还需要同一规格产品连续生产与交付的记录。'],
      [massProd ? '达成大规模量产前，哪几道工程门槛必须先过关？' : '谁可以放行小批试用，出现什么情况需要停止？',
        massProd ? '如果未区分产线建设完成与车规级稳定交付，采购和产能规划容易因良率不达标而被迫延期。' : '如果企业只核对中试结果，客户按另一套使用条件验收，双方可能在出现异常后才发现合格标准不同。',
        massProd ? '先明确车规验证、连续良率下限和单位成本目标，按阶段放行产能投资。' : '建议由企业提交测试边界，客户确认使用条件。双方约定未通过复验时的停用、排查和重新放行流程。',
        massProd ? '建议分阶段验证' : '建议明确责任', massProd ? '按小批示范、车规认证与规模扩产分设里程碑，不把前期节点等同于全面量产。' : '试用前由双方确认验收与退出条件。扩产作为独立决策，另行审议连续批次的质量和成本。'],
      edit);
  }

  function logistics(text,issue,prompt) {
    const limit = issue?.check === 'threshold' || (!issue?.check && /扩围|扩大试点|门槛/.test(text+prompt));
    const rates = issue?.check === 'rates' || /同期.*(履约|签收)/.test(issue?.title || '');
    const park = /园区/.test(text) && !/医疗|急件/.test(text);
    const medical = /医疗|急件/.test(text) && !/园区/.test(text);
    const compare = !(park || medical) || rates || /优先|先试|排序|比较/.test(prompt);
    if (limit && !rates) return point('扩围的放行条件',
      '试点阶段就提出如何评估扩围，有助于运营方提前保留签收和改派记录。',
      '业务方签认的达标规则、统一计算的按时签收率、异常改派记录，以及地面接续演练结果。',
      ['平均签收表现即使达标，哪条线路仍应暂缓扩围？',
        '如果超时集中在停运后的改派订单上，总体均值可能掩盖这段服务中断。新增线路一旦遇到同类情况，仍有交接风险。',
        '将正常运行和异常改派分开评估，并单列未签收订单。异常接续未通过验证的线路暂缓扩大。',
        '建议分线路判断','按线路核对正常履约与异常处置。总体平均值只能作为参考。'],
      ['现有签收记录能判断扩大试点后是否仍可履约吗？',
        '只看已签收订单，会遗漏取消、未送达和改派失败的任务，扩围评估也就看不到这些损失。',
        '先明确到期订单的纳入规则，逐单核对受理、改派和签收时间，再与同线路地面配送对照。',
        '扩围依据待补','把未完成订单和异常处置纳入同一批次的核查记录，再评估能否扩大。'],
      ['没有业务方认可的达标条件，谁来决定扩围？',
        '相同的签收表现可能被不同单位解读为达标或未达标。现场还需要知道，接续失败时谁有权暂停新增线路。',
        '建议由业务方在试点前确认指标下限和异常处置要求。运营方提交演练与实测结果，未通过时继续限定试点范围。',
        '暂缓扩围决定','先确定达标规则和复验责任，再按实际履约结果决定是否扩围。具体门槛由业务方确认。'],
      issue?.check==='threshold' ? '扩大试点前，由业务方确认按时签收率的计算口径和达标下限。运营方需提交同期履约记录与异常改派演练结果。条件未确认或演练未通过时，维持现有试点范围。' : '');
    const trial = /小范围|试点次序|试点宜优先|先检查试点单位|试点优先次序/.test(text);
    const proposed = '可先在签收记录可回查、交接责任明确且具备地面接续能力的线路开展小范围验证。医疗急送核对急件按时签收情况，园区配送核对高峰时段连续履约情况。取得两类场景同期、同口径的实际记录后，再比较试点次序。';
    return point(compare ? '先试哪类配送' : park ? '高峰期履约' : '急件交接时效',
      compare ? '有现成记录和固定交接人的线路更容易核查。先选这样的线路试运行，可以在有限范围内获得可对照的记录。'
        : park ? '固定交接点便于连续记录每笔任务从受理到签收的耗时。' : '急件交接有明确的时限要求，适合用受理和签收时间检验整段配送。',
      compare ? '医疗急送和园区配送在相同统计期内的到期订单、按时签收、超时、取消和改派记录，另附同线路地面配送基准。'
        : park ? '高峰与平峰的逐单受理时间、排队时长、交接时间和未签收原因。' : '急件承诺时限、受理到签收的时间戳、异常改派耗时和同线路地面配送记录。',
      [compare ? '两类线路都能满足准入条件时，凭什么决定先试哪一类？' : park ? '平峰履约顺畅，高峰时还能保持吗？' : '空中运输更快，急件就能更早交到收件人手里吗？',
        compare ? '假设医疗急送已有稳定的地面服务，园区订单却常在高峰积压。只看急件的重要性，可能错过更有改善空间的线路。' :
          park ? '假设订单集中到达，而交接点只能逐单处理。排队可能抵消运输节省的时间。' : '假设装卸和末端交接要等待，飞行节省的时间可能被抵消。若再遇停运改派，急件甚至可能晚于地面配送到达。',
        compare ? '先约定试点要解决的是急件延误还是高峰积压。分别对照现有地面方案，看哪项问题更突出、试点更有机会改善。' : '从受理开始计时，直到收件人签收。将异常订单单列，再与同时段、相近起讫点的地面配送比较。',
        '建议补充对照',compare ? '把能否试点和优先次序分开。两类场景都能试时，按试点目标比较各自相对地面方案的改善空间。' : '按全程签收时间判断时效收益，单列等待和改派造成的延误。'],
      [rates ? '还没有同期签收率，可以先试吗？' : compare ? '具备试点条件，就能判断哪类场景表现更好吗？' : '签收率的分母包含未完成订单吗？',
        compare ? '医疗急送与园区配送的订单节奏、承诺时限可能不同。即便各有成功案例，统计期或分母不同也无法判断谁的实际履约更稳定。'
          : '只统计已经完成的订单会漏掉未签收任务。若最难履约的订单恰好没有完成，按时率会被高估。',
        compare ? '先把试点资格和履约排名分开。具备交接与接续条件的线路可先验证，排序待取得可比记录后再做。'
          : '列出统计期内的到期订单，说明未签收、取消和改派如何处理，并保留逐单核查记录。',
        compare ? '暂不作优劣排序' : '需核实统计口径',compare ? '记录可回查、交接责任明确且能安排地面接续的线路，可先小范围验证。两类场景的优劣要等同期、同口径的实测记录才能判断。' : '先核查订单是否全部入账，再解释签收表现。'],
      [park ? '高峰积压时由谁调度后续订单？' : '试运行途中停运，急件由谁接手？',
        park ? '如果排队已经超过剩余承诺时间，继续按原计划派单只会扩大积压。' : '如果没有约定切换方式和交接责任，现场人员可能一直等待恢复运行，错过地面改派时机。',
        '建议由调度方确认剩余时限，提前约定转交地面配送的条件和接收人。先演练异常交接，再决定开放哪些线路。',
        '建议明确接续责任', '把接续责任人、改派条件和签收记录纳入试点准入检查。'],
      compare && (rates || trial) ? proposed : '');
  }

  function pending(ai) {
    return point('缺少可检验的观点',
      '这里列出了研究方向，适合用来安排下一步调查。',
      ai ? '具体应用任务、原有人工流程、可对照的任务样本、复核耗时和差错记录。' : '一个具体对象、可比较的基准、预期变化，以及什么结果会推翻该判断。',
      ['这段话提出了可以被反例推翻的判断吗？',
        '文字介绍了打算研究什么，还没有说明预期会观察到哪种变化。无论后续结果怎样，目前的说法都很难被推翻。',
        ai ? '可先问，在同类写作任务中，加入 AI 后从起草到人工复核结束的总耗时是否下降？如果返工抵消了节省的时间，就要修改假设。'
          : '请先写出预期结果和比较对象，再说明出现什么观察时愿意改变看法。',
        '先明确观点','保留这段作为研究说明。另选一个有明确结果的判断进行论证。'],
      ['哪一份记录能直接回答研究问题？',
        '研究方法说明了怎么查，读者还看不到具体观察结果，也不知道结论来自哪条记录。',
        ai ? '可以比较同类任务采用 AI 前后的总工时和复核结果，单列因错误而返工的时间。' : '先补一条有出处的观察，并写明它能回答哪个问题、还有哪些内容不能据此判断。',
        '需补研究发现','目前可以说明研究方法，尚不能据此判断实际效果。'],
      ['读完这段，负责人能作出什么决定？',
        '缺少具体的选择和验收条件，执行人无法据此决定继续、调整或停止。',
        '先列出待选方案，指定验收人和需要核对的结果。结论尚未形成时，可先批准调查计划。',
        '先明确决策问题','把研究计划与实际建议分开，补齐决策条件后再讨论执行。']);
  }

  function aiUse() {
    return point('AI 的净收益',
      '在输入和验收标准相对固定的任务里，先让 AI 生成候选结果、再集中复核，是一个可以实测的方案。',
      '同类任务的人工基准、模型处理时间、人工复核与返工工时、最终验收结果以及未通过的样本。',
      ['初稿更快，整个任务就会更快吗？','假设生成节省了时间，复核人却要逐项回查出处并重做错误部分，最终交付可能更晚。','在验收标准不变的前提下，从任务开始计到验收结束，并比较返工原因。','需验证净收益','把起草速度和最终交付速度分开评价，计入人工复核与返工。'],
      ['用来对照的任务难度相同吗？','如果只把简单任务交给 AI，而人工组负责复杂任务，两组结果会同时反映任务难度和工具差异。','对同类输入使用相同的验收规则，保留未通过的任务，再比较总耗时和差错情况。','需要可比样本','先控制任务难度和验收标准，再判断 AI 带来的变化。'],
      ['输出未通过验收时，谁负责纠正？','如果没有复核人与人工接手条件，节省的处理时间可能转化为下游的核对成本。','限定试用场景，指定复核人，并约定连续出现同类错误时如何转回人工流程。','建议限定试用','先在能复核、可回退的任务中验证，再按验收结果决定是否扩大。']);
  }

  function other(text) {
    if (/选址|区域.*(企业|配套)|同处一地|产业集聚/.test(text)) return point('选址与验证周期',
      '材料供应、测试和客户反馈如果能在同一地区衔接，有机会缩短验证周期。',
      '每个备选地区的设备排期、样品运输、送检到出报告的耗时，以及客户接受检测结果的条件。',
      ['离测试平台近，验证就能更快吗？','即使实验室就在附近，设备排期过长或客户不接受该平台的报告，团队仍要重新送检。','按拿到客户认可结果的总时间比较候选地区，把等待和复验都计入。','建议核对实际可用性','比较从送样到客户认可的总周期，避免用距离或机构数量代替可用性。'],
      ['缩短周期的判断有哪些可核对的记录？','设备名录只说明配置。若未核对开放时段、可受理的样品和客户验收条件，就无法估算等待时间。','用相近规格的实际送检记录比较排期、出报告和客户复验。','需补送检记录','按相同规格、相同验收要求比较验证周期。'],
      ['确定地点前，哪件事值得先做？','签约后才发现检测条件不被客户认可，团队就要重新寻找平台。','先请客户确认检测规范，用代表性样品走完送检、出报告和验收流程。','建议先做送样验证','把样品受理和客户认可作为选址前的验证事项。']);
    if (/成功案例|企业自述|披露.*进展|框架协议|意向订单|客户退出/.test(text)) return point('样本代表性',
      '跟踪公开进展可以找到可回查的项目和关键节点。',
      '纳入项目的名单与筛选条件、最早披露的目标进度、实际验收记录，以及延期、退出和未披露项目的状态。',
      ['失去后续消息的项目，是否还留在样本里？','如果只有按期完成的项目持续发布进展，直接统计有近况的项目会漏掉可能延期的项目。','固定最初纳入的项目名单，按约定时间回查。把未披露单列，避免把它直接记成成功或失败。','建议追踪完整样本','以最初的项目名单为准，公开进展和未披露状态分别列示。'],
      ['企业披露与客户实际验收如何对应？','同一项目可能多次发布进展，签署意向也不一定产生实际交付。','按项目、产品和验收节点去重，核对客户签收凭证，并标出没有外部确认的记录。','需核对交付凭证','区分意向、送样和验收，避免重复计算。'],
      ['多久没有更新，项目还应列入决策依据吗？','如果不约定复核节点，过时的进度可能继续影响采购和投入计划。','按合同或公告约定的节点复核，到期缺少凭证时先标为待核实。','建议明确复核节点','将每次更新关联到实际凭证，未核实的项目暂不用于估计交付能力。']);
    if (/专利|技术成熟度|实验室单体|TRL/.test(text)) return point('研发活动与成熟度',
      '专利和试验记录可以帮助定位值得追踪的技术方向。',
      '目标产品、样品规格、验证环境、测试报告和客户复验记录。涉及专利计数时，另需同族去重规则。',
      ['研发活动增加，能说明技术更接近应用吗？','同一项研发成果可能在不同地区分别申请专利，申请量增加时，产品却可能仍停留在原来的验证阶段。','把专利归到具体产品，再核对产品在哪种环境下通过了哪些测试。','建议分开判断','专利用于观察研发布局，成熟度依据相应产品的验证记录判断。'],
      ['测试环境与目标应用一致吗？','实验室单体测试没有覆盖系统集成后的全部条件，沿用同一等级可能高估适用范围。','把每项测试与样品规格、环境和验收条件对应。未覆盖的工况单独列为待验证。','需补验证记录','只在可回查的验证范围内评价技术成熟度。'],
      ['进入下一阶段前，哪项试验必须完成？','笼统要求提高成熟度，团队仍不知道需要补齐哪项工程验证。','由研发和使用方共同列出下一阶段的工况、测试方法与验收责任。','建议明确里程碑','按具体验收记录决定是否进入下一阶段。']);
    if (/政策|补贴|申报|资金兑现/.test(text)) return point('政策能否落到项目',
      '政策文本可以用来筛选符合支持方向的项目。',
      '现行条款和有效期、适用主体、申报与验收条件，以及本项目的获批和兑现凭证。',
      ['符合政策方向的项目一定能获得资金吗？','项目可能符合支持方向，却不满足申报主体或实施时间的要求。','逐条核对资格和时间窗口，未获确认的资金在预算中单列。','建议限定适用范围','方向性支持与项目实际获批分开陈述。'],
      ['文中能追溯到适用于该项目的条款吗？','概括性的政策介绍可能省略例外条款，公开报道也无法证明具体项目已经获批。','回到有效文本及项目批复，逐项核对适用主体和时间。','需核对适用条款','将政策适用性与资金是否已落实分开核验。'],
      ['资金延迟到位，项目还能按期推进吗？','如果采购计划依赖尚未确认的资金，兑现延迟可能中断后续工作。','按尚未取得支持的情形复核预算，约定哪些支出需等资金确认后启动。','建议补充备用方案','把资金兑现条件写入项目排期。']);
    if (/增长|提高|增加|降低|减少|提升|下降|超越|领先|优于|排名|占比|份额|比率|[%％]/.test(text)) return point('比较基准',
      '如果对象、观察期和计算方法保持一致，比较结果可以帮助识别变化方向。',
      '比较双方的原始记录、观察起止日期、样本纳入规则和计算方法。涉及比例时需同时给出分子与分母。',
      ['更换样本后，差异还会存在吗？','如果本期剔除了表现较弱的对象，总体结果可能改善，而留下的每个对象都没有变化。','保留一组前后都能观察到的对象，再比较结果，并单列新增与退出样本。','建议核查样本变化','先区分样本构成变化和同一对象的实际变化。'],
      ['读者能按原始记录复算出这个结果吗？','即使两个数字都来自可靠来源，时间窗口或统计对象不同也会让比较失去意义。','把时间、样本和计算口径列在一起，能换算时再比较，无法换算的结果分开呈现。','需核对比较口径','在相同观察范围内复算结果，再确认差异是否成立。'],
      ['这项差异值得改变现有安排吗？','如果换一种统计窗口就会改变方向，立即调整资源可能带来额外成本。','先确认触发调整的业务条件，再核查不同时间窗口下是否仍满足条件。','建议设置决策条件','把调整条件和复核方式写清楚，再决定是否行动。']);
    if (/导致|造成|源于|因为|带来|推动|取决于|归因|影响/.test(text)) return point('原因能否成立',
      '原文给出了值得检验的解释，可以用来组织后续核查。',
      '原因出现和结果发生的时间、未受该因素影响的对照对象，以及同期其他变化的记录。',
      ['有没有另一种原因，也能解释相同结果？','如果对照对象没有经历文中所说的变化，却出现了同样的结果，就要考虑共同的外部因素。','比较变化发生前后的时间顺序，再检查未受影响的对象是否也有同样趋势。','建议保留其他解释','将原因作为待检验的解释，核对对照样本后再判断影响。'],
      ['现有材料能区分先后关系和因果关系吗？','先后发生的两件事也可能受到同一外部条件影响。只按时间排列，难以判断谁造成了变化。','补充过程记录和对照结果，说明哪些其他因素已排查。','因果依据待补','先陈述可核实的变化，再列出仍需检验的解释。'],
      ['如果判断错了原因，如何及时发现？','即使措施执行到位，真正影响结果的因素也可能没有改变。','先选可逆的小范围措施，记录执行前后的变化，并约定无改善时如何调整。','建议先验证机制','先验证措施能否改变目标结果，再扩大投入。']);
    return point('适用条件',
      '可以先把这条观点作为待验证的判断，检查它在哪些情形下成立。',
      '一份能回查的原始记录、一例条件相近但结果不同的案例，以及两者在对象、时间和执行条件上的差异。',
      ['在相似情形下，什么会让判断失效？','即使现有案例符合预期，也可能依赖某个只在该案例中具备的条件。换到缺少该条件的场景，结果可能改变。','找出原案例依赖的具体条件，再选一个缺少该条件的对象对照。','建议补充边界','明确判断适用的对象和条件，同时列出会推翻它的观察结果。'],
      ['哪条记录能直接检验这一判断？','多份材料如果都转述同一份原始记录，重复出现并不会增加独立证据。','追溯到最初的观察记录，核对对象和时间，再找独立来源交叉验证。','建议回查原始依据','将直接观察与转述分开，说明证据能够支持的范围。'],
      ['执行人据此能决定何时开始、何时停止吗？','如果只写预期效果，各方可能采用不同的成功标准，遇到偏差也难以及时调整。','先由执行人与验收人确认适用对象、可观察结果和停止条件。','建议补充执行条件','写明谁来执行、验收哪些结果，以及什么情况下暂停。']);
  }

  const template = /^(?:研究(?:主题|目标|范围|对象)|目标读者|本章回答|本次委托|本节分析重点|写作补充要求)[：:]|用于考察|应先从会话材料中提取|请选择|建议先选择一个可验证的判断|尚不足以对.*作出确定判断|本次会话尚未附|当前首先需要明确观察对象|分析起点是明确研究对象|本节围绕.*界定观察对象|先梳理现有条件、参与主体|明确各方案的责任主体、验证指标|需在一致口径下比较不同时点|应分别记录原文表述|应统一对象类型、统计时点/;
  const aiTopic = /\bai\b|人工智能|生成式|大模型|模型输出|智能助手/i;
  const batteryTopic = /固态电池|全固态|半固态|电芯|电解质/;
  const deliveryTopic = /医疗急送|园区配送|地面接续|按时签收|急件|地面配送|改派/;
  const usable = source => source && source.available !== false && str(source.excerpt);
  function sourceNote(row,item) {
    const where = row.title ? '《' + row.title + '》' : '这份材料';
    if (!usable(row)) return where + '没有可读取的摘录，文件名不能用作证据。';
    if (row.kind === 'metric') return where + '说明计算口径，未提供本次研究的观测值。';
    if (row.demo) return where + '是演示材料，只能用来核对方法，不能用于判断实际表现。';
    if (row.boundary) return where + '需按原有范围解读。' + row.boundary;
    const passage = str(row.excerpt);
    if (item.topic === 'battery' && /测试|样品|实车/.test(passage))
      return where + '涉及样品或测试。请核对是否同时给出了该产品连续生产和交付的记录。';
    if (item.topic === 'delivery' && /开通|首飞|航线/.test(passage))
      return where + '提到航线运行。判断履约效果还需核对从受理到签收的记录。';
    return where + '仅提供了摘录。请回到原始记录，核对它与所选判断的对象、时点和条件是否一致。';
  }
  function findSource(sources,question,item) {
    const numbered = question.match(/(?:第\s*|\[|【|来源\s*|材料\s*)(\d+)\s*(?:份|条|个|篇|\]|】)?/);
    if (numbered) return sources[Number(numbered[1])-1];
    const named = sources.find(s => s.title && question.includes(s.title));
    if (named) return named;
    const keywords = (question.match(/测试|实车|条例|台账|论文|专利|订单|模拟|指标|签收率|良率|成本|客户|中试/g)||[]);
    const preferred = item.topic === 'delivery' ? deliveryTopic : item.topic === 'battery' ? batteryTopic : null;
    const score = row => {
      const text = [row.title,row.excerpt,row.source].join(' ');
      return keywords.filter(k => text.includes(k)).length * 10 + Number(usable(row) ? 3 : 0) +
        Number(preferred?.test(text) ? 2 : 0) + Number(row.role === 'con');
    };
    return sources.slice().sort((a,b) => score(b)-score(a))[0];
  }
  function reviewIssue(ctx,opts,text) {
    if (opts.issue) return opts.issue;
    if (opts.free || !text) return;
    return list(ctx.qualityIssues).find(issue => !issue.resolved && str(issue.quote) === text);
  }
  function promptFocus(prompt,topic) {
    if (!prompt) return '';
    if (topic === 'battery') {
      if (/成本|返工|良率|报废/.test(prompt)) return '核对筛选、返工和报废是否都计入合格品成本。';
      if (/交付|复验|客户|验收|安全/.test(prompt)) return '核对客户实际使用条件与验收条件是否相同。';
      if (/专利|论文/.test(prompt)) return '检查研发成果是否有对应的产品复验记录，避免用成果数量替代量产表现。';
      if (/延期|失败|退出/.test(prompt)) return '检查披露样本中是否包含延期、复验失败和退出的项目。';
    }
    if (topic === 'delivery') {
      if (/改派|异常|天气|停运/.test(prompt)) return '保留异常改派订单，单独比较停运后的签收表现。';
      if (/成本|费用/.test(prompt)) return '比较同一线路每笔完成订单的成本，计入改派费用与交接人力。';
      if (/时效|准时|签收/.test(prompt)) return '统一受理和签收的时间节点，核对未签收订单的处理方式。';
    }
    if (/样本|反例|偏差/.test(prompt)) return '检查纳入标准是否会排除与原判断相反的结果。';
    if (/成本|预算|费用/.test(prompt)) return '把初始投入、日常运行和异常处置纳入同一成本口径。';
    if (/执行|责任|落实/.test(prompt)) return '写明验收人、判断依据和未通过时的处置方式。';
    return '';
  }
  // ---------- what the single opposing agent says ----------
  // Written for a reader who is not a specialist. `mark` is the exact wording in the passage that a
  // finding points at. `keys` lets added material tick off an item that was waiting to be checked.
  const passages = [
    {when:/已经测试过的规格和使用条件/, code:'supported', ask:'加上限定以后，这句话还会被误读吗？',
      headline:'条件写清楚了，可以直接用。', keep:'写明了只限「已经测试过的规格和使用条件」，单独摘出去也不会被误读。',
      qa:{ask:'哪些条件算「已经测试过」？', answer:'以中试测试报告里写明的规格、温度和负载为准，超出的部分先补测。'}},
    {when:/^完成中试验证的固态电池适合先做小批试用/, angle:'evidence', code:'insufficient', ask:'现在的材料，撑得起这句话吗？',
      headline:'材料还不够，先把测试记录补上。',
      findings:[
        {title:'没附中试的测试记录', mark:'完成中试验证', text:'说「完成中试验证」，但没写测的是哪种规格、在什么条件下测的。现在能查到的只有一篇装车测试的报道。', cite:true},
        {title:'连续生产的情况还不知道', mark:'小批试用', text:'一批样品合格，不代表下一批也合格。报告里没有连续几批的记录。'}],
      items:[
        {text:'中试测试报告：哪种规格、在什么温度和负载下测的', who:'找项目组', keys:/中试|测试报告|温度|负载/},
        {text:'连续几批的合格率、返工和报废记录', who:'找生产负责人', keys:/合格率|良率|返工|报废|批次/}],
      interim:'完成中试的样品可以先小批试用，具体能用在哪些条件下，等测试记录补齐再定。',
      qa:{ask:'你说中试验证过了，记录在哪？', answer:'目前公开能查到的是一次装车测试，中试的测试报告正在找项目组要，拿到以后再定能用在哪些条件下。'}},
    {when:/^完成中试验证的固态电池适合先做小批试用/, code:'conditional', ask:'过了中试，就能交给客户试用吗？',
      headline:'能用，但要写清楚只限测过的规格和使用条件。',
      findings:[
        {title:'客户的用法，中试可能没测过', mark:'完成中试验证', text:'假设中试是在恒温下做的，客户却要在温差很大的地方用。中试合格，也说明不了客户那边能用。'},
        {title:'单独摘出去会被误读', mark:'适合先做小批试用', text:'限定条件写在下一段。只把这句放进汇报，别人会以为过了中试的都能拿去试用。'}],
      rewrite:t=>t.replace('的固态电池适合先做小批试用','的固态电池，可以先在已经测试过的规格和使用条件内小批试用'),
      qa:{ask:'中试都完成了，为什么不能直接给客户用？', answer:'中试只说明在测过的条件下没问题。客户的使用条件测过的可以先试，没测过的先补测。',
        open:'客户的使用温度、负载和中试条件的对照表，连续几批的合格率和返工记录。'}},
    {when:/能不能量产，还要看/, code:'supported', ask:'改完以后，还有没有说过头？',
      headline:'没有再说过头，可以直接用。', keep:'只说了已经做到的装车测试，能不能量产留到有数据再说。',
      qa:{ask:'那到底什么时候能量产？', answer:'要等连续几批的合格率、成本和耐久测试都有结果，现在还不能给时间。'}},
    {when:/装车测试，已经具备量产条件/, code:'refuted', ask:'测过一次装车，就算能量产了吗？',
      headline:'现有材料撑不起这句话，建议改掉。',
      findings:[
        {title:'依据只有一次装车测试', mark:'完成固态电池装车测试', text:'它引用的材料自己说这是「关键的第一步」，只测了一次，没提能不能连续生产。', cite:true},
        {title:'「具备量产条件」没有数据', mark:'已经具备量产条件', text:'连续几批的合格率、成本和耐久测试，报告里都没有。被问到就答不上来。'}],
      rewrite:t=>t.replace('，已经具备量产条件','，能不能量产，还要看连续多批的合格率、成本和耐久测试结果'),
      qa:{ask:'不是已经装车测过了吗，为什么还不能量产？', answer:'装车只测了一次，证明能用。能不能量产，要看连续几批的合格率、成本和耐久测试。',
        open:'连续几批的合格率、单位成本、耐久测试记录。'}},
    {when:/^专利申请反映研发布局/, code:'insufficient', ask:'申请多了，技术就更成熟了吗？',
      headline:'可以说「研发变活跃了」，先别说「技术成熟了」。',
      findings:[
        {title:'数量里可能有重复', mark:'申请数量增加', text:'同一项发明在几个国家各申请一次，会被数成好几件。数量涨了，不一定是技术多了。'},
        {title:'申请了，不等于做出来了', mark:'反映研发布局', text:'专利只说明有人在研究。做到哪一步，要看样品测试和合作方复验。'}],
      items:[
        {text:'去掉重复以后的专利清单，标明哪些还有效', who:'找知识产权同事', keys:/同族|去重|去掉重复|有效专利|授权/},
        {text:'对应样品的测试报告和合作方复验记录', who:'找项目组', keys:/复验|测试报告|样品测试/}],
      interim:'专利申请增加，说明研发变活跃了，还不能说明技术已经成熟。',
      qa:{ask:'专利涨得这么快，为什么还不能说技术成熟？', answer:'申请数量里可能有重复，也有没授权的。成熟没成熟，要看样品测试和合作方复验。'}},
    {when:/^半固态样品的交付记录配合客户验收结果/, code:'supported', ask:'改完以后，还有没有说过头？',
      headline:'没有再说过头，可以直接用。', keep:'交付和验收分开说了，不会让人以为送了样就算通过。',
      qa:{ask:'客户到底验收了没有？', answer:'以客户签字的验收记录为准，没签的只算送样。'}},
    {when:/^半固态样品的交付记录可以说明该产品的客户验证进度/, code:'conditional', ask:'交付了，就算客户验证过了吗？',
      headline:'能用，但要说清楚客户有没有验收。',
      findings:[{title:'交付不等于验收', mark:'交付记录', text:'送了样品也叫交付。客户测没测、过没过，光看交付记录看不出来。'}],
      rewrite:t=>t.replace('的交付记录可以说明','的交付记录配合客户验收结果，可以说明'),
      qa:{ask:'客户到底验收了没有？', answer:'目前能看到的是交付记录，验收结果以客户签字为准。', open:'客户签字的验收记录。'}},
    {when:/^量产判断容易受到成功案例选择的影响/, code:'supported', ask:'改完以后，还有没有说过头？',
      headline:'没有再说过头，可以直接用。', keep:'去掉了没有比较过的「最」，意思没变，也不怕被追问。',
      qa:{ask:'为什么要把失败的也算进来？', answer:'只看成功的项目，会以为量产进度比实际快。'}},
    {when:/^量产判断最容易受到成功案例选择的影响/, code:'conditional', ask:'凭什么说是「最容易」？',
      headline:'意思没问题，「最」字站不住。',
      findings:[{title:'「最容易」没有比较过', mark:'最容易', text:'说「最」，就得和别的因素比过。报告里没有这个比较，被追问就答不上来。'}],
      rewrite:t=>t.replace('最容易','容易'),
      qa:{ask:'为什么要把失败的也算进来？', answer:'只看成功的项目，会以为量产进度比实际快。', open:'延期、复验没通过和客户退出的项目清单。'}},
    {when:/把扩大投入的时点与可复核的里程碑挂钩/, code:'insufficient', ask:'到底等到哪一步，才能加大投入？',
      headline:'方向对，但没说清楚看哪几个节点。',
      findings:[
        {title:'「里程碑」没说是哪几个', mark:'可复核的里程碑', text:'看完不知道要等到什么时候、看到什么结果，才能加大投入。'},
        {title:'晚多久算「延后」，没说', mark:'关键验证延后', text:'晚一个月和晚一年，处理办法不一样。没有界线，到时候容易各说各的。'}],
      items:[
        {text:'里程碑清单：每一个是什么、怎么算达标', who:'找项目负责人', keys:/里程碑|达标/},
        {text:'谁来确认达标，晚多久就要调整计划', who:'找项目负责人', keys:/确认人|责任人|延后|延期/}],
      interim:'建议先列出要看的关键节点，再决定什么时候扩大投入。',
      qa:{ask:'什么时候能扩产？', answer:'先把要看的节点和达标标准定下来，到了再议，现在不给具体时间。'}},
    {when:/每一次交接都可能放大批次差异/, code:'supported', ask:'这句话有没有说过头？',
      headline:'没挑出硬伤，可以直接用。', keep:'用的是「可能」，没有说死。后一句说了先查什么，看的人知道下一步做什么。',
      qa:{ask:'怎么知道问题出在哪一环？', answer:'先把每批材料和出问题的记录对上，对得上就能找到是哪一环。'}},
    {when:/^建议管理层先批准边界明确的小批验证计划/, code:'supported', ask:'照这句去批，会不会有漏洞？',
      headline:'没挑出硬伤，可以直接用。', keep:'批什么、什么情况下停、什么时候再谈扩产，都写到了。',
      qa:{ask:'为什么不现在一起批扩产？', answer:'小批验证的结果还没有，先批能控制住的部分，扩产等有数据再单独议。'}},
    {when:/^试用前，企业与客户应共同确认目标工况/, code:'supported', ask:'照这句去做，会不会漏掉什么？',
      headline:'没挑出硬伤，可以直接用。', keep:'谁来确认、确认什么、没测过怎么办，都写到了。',
      qa:{ask:'谁来定这些条件？', answer:'企业和客户一起定，没测过的条件先补测，再决定交不交付。'}}
  ];
  const curated = (text,angle) => {
    const hits = passages.filter(p => p.when.test(text));
    return hits.find(p => p.angle === angle) || hits.find(p => !p.angle);
  };
  // A sentence without prepared content is challenged by how it is worded. Strong words are pointed at, careful
  // wording passes, and a conclusion that gives no basis is never passed as "ready to use".
  const careful = /可能|或许|不能|无法|不宜|不足以|只能|只有|只说明|取决于|要看|若|如果|当[^，。]{2,20}时|(?:仍|还)(?:需|要|应|可能)|优先(?!布局|投入|投资|发展|服务)|(?<![优领])先[^，。；发进行]{1,14}(?:，再|$|。)|首先|要(?:结合|对照|同时)|可(?:把|用于|用[^，。]{2,20}衡量|围绕|沿着)|应[^，。]{0,24}(?:核实|核对|保留|分开|确认|补齐|记录|对照|调整)|再(?:核对|单独|比较)|不同。?$/;
  const strong = [
    {re:/必然|肯定会?|一定会?|完全可以|毫无疑问|唯一|全面(?:取代|领先|超越)/, always:true, make:w => ({
      ask:'有没有例外？', headline:'话说得太满，先核实有没有例外。',
      find:['有一个例外就站不住','用了「' + w + '」，只要有一个反例，这句话就不成立。'],
      items:[['有没有不符合这句话的例子','找业务负责人'],['支撑这句话的数据，范围有多大','找提供数据的人']],
      qa:['有没有例外？','目前还没查全，查完再定这句话怎么说。']})},
    {re:/(?:多位|有|业内|行业)?(?:专家|机构|分析师|业内人士|业内|市场)(?:们)?(?:普遍|一致)?(?:认为|表示|指出|预计)/, always:true, make:w => ({
      ask:'是谁说的、什么时候说的？', headline:'没写是谁说的，先补上出处。',
      find:['没写是谁说的','「' + w + '」没写是谁、在哪里说的。被追问就对不上。'],
      items:[['说这话的人或机构、原话和时间','找提供材料的人'],['有没有不同的看法','找业务负责人']],
      qa:['哪位专家说的？','出处正在补，补齐以前先不引用。']})},
    {re:/最(?!近|后|终|初)[^，。；的]{1,4}|(?:首要|主要|关键|核心)(?:因素|变量|原因|问题|障碍|短板|瓶颈|环节)/, make:w => ({
      ask:'凭什么说是「' + w + '」？', headline:'没和别的比过，先核实。',
      find:['没和别的比过','说「' + w + '」，就得和别的都比过。报告里没有这个比较，被追问就答不上来。'],
      items:[['还有哪些因素，各占多大','找提供数据的人'],['排出先后的办法是什么','找业务负责人']],
      qa:['凭什么说是「' + w + '」？','目前还没和别的因素比过，先说它有影响，不排先后。']})},
    {re:/更(?:适合|重要|值得|容易|明显|可靠|安全|便宜|具[^，。；的]{2,4}|[好高低强弱快慢大小优多少])|较(?:高|低|大|小|好|差|强|弱|快|慢)|高于|低于|优于|劣于|超过|不如/, make:(w,t) => /相比|比[^，。]{1,12}更/.test(t) ? ({
      ask:'按什么比出来的？', headline:'没说按什么比，先补上。',
      find:['没说按什么比','说「' + w + '」，得说清按哪项数据比、差多少。报告里没写。'],
      items:[['两边对比用的数据和测试条件','找提供数据的人'],['差多少才算「' + w + '」','找业务负责人']],
      qa:['按什么比出来的？','对比用的数据正在补，补齐以前先不下结论。']}) : ({
      ask:'「' + w + '」是跟谁比的？', headline:'没说跟谁比，先补上。',
      find:['没说跟谁比','说「' + w + '」，就得有比较的对象。跟谁比、按什么比，报告里没写。'],
      items:[['跟谁比、比的是哪一年','找提供数据的人'],['两边是不是用同一种算法','找提供数据的人']],
      qa:['跟谁比出来的？','比较的对象和口径正在补，补齐以前先不排高低。']})},
    {re:/预计|预期|有望|将(?!于)(?:会|要|在|成为|进入|达到|决定|迎来|持续|保持|实现)?|未来/, make:() => ({
      ask:'要是没按预想的来呢？', headline:'前提没写清，先补上。',
      find:['没说要满足什么条件','这是对以后的预测。什么条件下才会这样，报告里没写，条件一变就不成立。'],
      items:[['预测用的数据是哪年的、谁给的','找提供数据的人'],['出现什么情况，这句话就不成立','找业务负责人']],
      qa:['要是没按预想的来呢？','先把前提列清楚，到时候对照着看，有变化就更新。']})},
    {re:/受[^，。；]{2,12}影响|导致|带来|带动|推动|拉动|造成|源于|得益于|由于|因为|使得/, make:() => ({
      ask:'会不会是别的原因？', headline:'原因说得太肯定，先核实。',
      find:['别的原因没排除','只写了一个原因。同一时期还有没有别的变化，报告里没说。'],
      items:[['没受这个因素影响的例子，结果是不是也一样','找业务负责人'],['同一时期还有哪些变化','找业务负责人']],
      qa:['会不会是别的原因？','目前只能说两件事同时发生，是不是它引起的还在核实。']})},
    {re:/(?:说明(?!书|中)|表明|意味着|反映|证明)[^，。；？?]{1,16}/, make:() => ({
      ask:'前面那件事，真能推出这个结论吗？', headline:'中间少了一步，先核实。',
      find:['怎么推出来的，没写','前面说的是一件事，后面的结论是另一件事。两件事怎么连上的，报告里没写。'],
      items:[['能直接证明这个结论的数据或记录','找提供数据的人'],['有没有前面成立、结论却不成立的例子','找业务负责人']],
      qa:['这个结论是怎么得出来的？','目前只有间接的迹象，直接的证据正在找。']})},
    {re:/已经?(?:具备|形成|实现|达到|领先|成熟|掌握)[^，。；]{0,12}|处于[^，。；]{0,14}(?:领先|前列|阶段)|具备[^，。；]{0,14}(?:条件|能力|配套|优势)|(?:明显|显著|快速|迅速|大幅)(?:增长|提升|放缓|下降|加快)?|领先|优势|成熟(?!度)|巨大|激烈|强劲|可行|薄弱|短板|瓶颈|难以[^，。；]{2,6}|很[少多大高低快强]|影响(?:增加|加大|减弱)/, make:w => ({
      ask:'凭什么说「' + w + '」？', headline:'「' + w + '」还缺依据，先核实。',
      find:['「' + w + '」没有依据','怎样才算「' + w + '」，报告里没写标准，也没有对应的数据。被问到就答不上来。'],
      items:[['能证明「' + w + '」的数据或记录','找提供数据的人'],['判断标准是什么、谁定的','找业务负责人']],
      qa:['凭什么说「' + w + '」？','目前还没有能直接证明的数据，正在找依据，拿到以后再下结论。']})},
    {re:/建议[^，。；]{0,8}|应(?:当|该)?(?:尽快|加快|加大|优先)|可以考虑|优先(?:布局|投入|投资|发展|服务)[^，。；]{0,6}/, make:() => ({
      ask:'什么情况下不该这么做？', headline:'什么时候不适用，没写清。',
      find:['没写什么时候不适用','照这句去做，碰到例外怎么办，报告里没说。'],
      items:[['哪些情况不适用','找业务负责人'],['谁来做、怎么算做完','找项目负责人']],
      qa:['什么情况下不该这么做？','例外情况正在补，补齐以前先小范围试。']})}
  ];
  const bare = {
    ask:'凭什么这么说？', headline:'这句话还没写依据，先核实。',
    find:['没写依据','这句话下了结论，但没写是根据什么得出来的。被问到就答不上来。'],
    items:[['能直接支撑这句话的数据或记录','找提供数据的人']],
    qa:['这句话的依据是什么？','正在找能直接支撑的材料，找到以前先不用。']
  };
  function keepOf(text) {
    const maybe = text.match(/可能|或许/)?.[0];
    return maybe ? '用的是「' + maybe + '」，没有说死。' :
      /不能|无法|不宜|不足以|只能|只有|只说明/.test(text) ? '它在提醒别说过头，留了余地。' :
      /若|如果|当[^，。]{2,20}时/.test(text) ? '写明了什么情况下怎么做。' :
      /(?:仍|还)(?:需|要)|要看|取决于/.test(text) ? '写明了还要看什么，没有急着下结论。' :
      /不同。?$/.test(text) ? '说的是常见情况，没有说过头。' : '说清了怎么做、看什么，没有说过头。';
  }
  function general(text) {
    const kind = window.ReportClaims.passage(text).kind;
    if (kind === 'note') return {code:'supported', ask:'', headline:'没什么可挑的，照原样放着就行。', keep:'它没有下结论，也就没有站不住的地方。'};
    if (kind === 'fact') return {code:'insufficient', ask:'这件事是真的吗？', headline:'先核对出处，再用。',
      findings:[{title:'要能查到出处', text:'这句只说了一件事。时间、数字和说法，都要和原始材料对得上。'}],
      items:[{text:'这件事的原始材料，时间、数字和说法都对得上', who:'找提供数据的人'}],
      qa:{ask:'这个从哪来的？', answer:'以原始材料为准，没核对到之前先不用。'}};
    const mild = careful.test(text), rule = strong.find(row => row.re.test(text) && (row.always || !mild));
    if (!rule && mild) return {code:'supported', ask:'这句话有没有说过头？', headline:'没挑出硬伤，可以直接用。', keep:keepOf(text)};
    const word = rule ? text.match(rule.re)[0] : '', {ask,headline,find,items,qa} = rule ? rule.make(word,text) : bare;
    return {code:'insufficient', ask, headline, findings:[{title:find[0], text:find[1], mark:word}],
      items:items.map(([text,who]) => ({text,who})), qa:{ask:qa[0], answer:qa[1]}};
  }
  function codeOf(verdict,issue) {
    if (/不成立|反证/.test(verdict)) return 'refuted';
    if (/^可保留|保留原有/.test(verdict)) return 'supported';
    if (issue || /分歧|待补|需补|需核|需验证|需要可比|暂不作|回查|不足|暂不能/.test(verdict)) return 'insufficient';
    return 'conditional';
  }
  const pointed = (rows,text) => {
    const here = rows.filter(f => !f.mark || text.includes(f.mark));
    return here.length ? here : rows.slice();
  };
  // One result object for the panel: verdict, findings, and exactly one next step.
  function review(item,sources=[]) {
    const text = str(item.original), kept = item.plans?.[0]?.kind === 'replace' ? item.plans[0].value : '';
    const base = curated(text,item.angle) || item.topic !== 'delivery' && !item.issue && general(text) || {
      code:codeOf(str(item.verdict),item.issue), headline:item.conclusion, ask:item.question,
      findings:[
        {title:{evidence:'依据还不够',decision:'怎么执行没写清'}[item.angle] || '有例外情况没写进去', text:item.no},
        {title:'还缺能核对的记录', text:'需要的是：' + item.missing}],
      items:[{text:item.missing},{text:'核对办法：' + item.response}], interim:item.conclusion, keep:item.yes,
      qa:{ask:item.question,answer:item.response,open:item.missing}
    };
    // Number the findings in the order the words appear in the sentence. When only part of a prepared
    // passage was selected, keep the findings that point at words in it.
    const at = f => f.mark && text.includes(f.mark) ? text.indexOf(f.mark) : Infinity;
    const result = {code:base.code, ask:base.ask, headline:base.headline, findings:pointed(list(base.findings),text).sort((a,b) => at(a) - at(b) || 0), keep:base.keep || '', qa:base.qa,
      rewrite:kept, items:[], interim:base.interim || '', added:0};
    // Without a usable rewrite there is nothing to replace, so the label must say "check first" as well.
    if (['conditional','refuted'].includes(result.code) && !kept) {
      result.code = 'insufficient';
      if (!base.items) result.items = [{text:item.missing || '能直接支撑这句话的原始记录。'}];
    }
    if (result.code === 'supported') result.findings = [];
    if (result.code === 'insufficient') {
      const added = list(sources).filter(s => !s.preset && s.id !== 'battery-test' && s.kind !== 'metric');
      result.added = added.length;
      result.items = (result.items.length ? result.items : list(base.items)).map(({keys,...row}) => ({...row,
        from:keys ? added.find(s => keys.test(str(s.text) || str(s.excerpt)))?.title || '' : ''}));
      // Findings and items are written in the same order: what a file has answered is no longer a fault.
      const open = list(base.findings).filter((f,i) => !result.items[i]?.from);
      result.findings = pointed(open,text).sort((a,b) => at(a) - at(b) || 0);
      const left = result.items.filter(row => !row.from).length;
      if (result.items.length && !left) {
        result.code = 'supported'; result.findings = [];
        result.headline = '补的材料都对上了，这句话可以用。';
        result.keep = '要核实的记录，在你补充的' + [...new Set(result.items.map(row => '《' + row.from + '》'))].join('、') + '里都找到了。';
      } else if (left < result.items.length) result.headline = '对上了一部分，还差 ' + left + ' 样。';
    } else result.added = list(sources).filter(s => !s.preset && s.id !== 'battery-test').length;
    return result;
  }
  const ask = text => curated(str(text))?.ask || '';
  function build(ctx={},opts={},sources=[]) {
    const sections = list(ctx.sections);
    const selected = sections.find(s => s.id === opts.sectionId && opts.sectionId != null);
    const explicit = str(opts.text) || (opts.free && (str(opts.claim) || str(opts.free))) || str(opts.issue?.quote);
    const original = explicit || (opts.free ? '' : selected ? str(selected.text) : str(ctx.text));
    if (!original && !opts.issue) return [];
    const selection = opts.free ? null : opts.selection || (explicit ? null : selected ? selected.selection : ctx.selection);
    const sameParagraph = s => selection && s.selection?.paragraph === selection.paragraph;
    const section = selected || sections.find(sameParagraph);
    const passage = list(ctx.candidates).find(sameParagraph);
    const paragraph = str(opts.containingText) || str(opts.paragraphText) || str(opts.fullText) || str(passage?.text) ||
      (section && sameParagraph(section) ? str(section.text) : sameParagraph(ctx) ? str(ctx.text) : '');
    const isFragment = opts.fragment || original.length < 12 ||
      (opts.fragment !== false && paragraph && paragraph !== original && paragraph.includes(original)) ||
      (explicit && !paragraph && !/[。！？.!?][”’」』）)]?$/.test(original));
    const issue = reviewIssue(ctx,opts,original);
    const check = issue?.check || (/同期.*(签收率|履约)/.test(issue?.title) ? 'rates'
      : /扩(大|围).*(条件|门槛)/.test(issue?.title) ? 'threshold' : '');
    const angle = angleFor({...opts,issue:issue ? {...issue,check} : null});
    const prompt = str(opts.prompt);
    const text = isFragment && paragraph?.includes(original) ? paragraph : original;
    const topicText = opts.free ? text : [ctx.title,section?.title,text].join(' ');
    const pendingClaim = template.test(text) || (!opts.issue && !text) || (text.length < 8 && !/[应须需会能]|可以|降低|提升/.test(text));
    const delivery = check === 'rates' || check === 'threshold' || deliveryTopic.test(text) ||
      (/低空物流|医疗急送|园区配送/.test(topicText) && /配送|签收|试点|线路|扩围/.test(text));
    const cells = batteryTopic.test(topicText) && /中试|小批|扩产|扩大生产|量产|连续交付|合格品|良率|报废|试用|工况/.test(text) &&
      !/论文|专利|政策|地区|选址|成功案例|企业自述|框架协议|意向订单|客户退出/.test(text);
    const isAI = aiTopic.test(topicText);
    let topic, data;
    if (pendingClaim && !check) { topic='pending';data=pending(isAI); }
    else if (delivery) { topic='delivery';data=logistics(text,{...issue,check},prompt); }
    else if (cells) { topic='battery';data=battery(text,prompt); }
    else if (isAI && /效率|提[高升]|节省|替代|人工|成本|自动|复核|时间|准确|起草|更快|交付|省时/.test(text)) { topic='ai';data=aiUse(); }
    else { topic='other';data=other(text); }
    const [question,no,response,verdict,conclusion] = data[angle];
    const focus = promptFocus(prompt,topic);
    const needed = str(issue?.needed) || str(issue?.suggestion);
    const reason = str(issue?.reason) || str(issue?.evidence);
    const item = {
      sectionId:section?.id, group:angles[angle], angle, topic,
      title:str(issue?.title) || data.title,
      target:opts.free ? '自定义观点' : str(issue?.location) || str(opts.title) || str(passage?.title) || str(section?.title) || '所选原文',
      original,question,yes:data.yes,no:reason ? reason + ' ' + no : no,
      response:focus ? response + focus : response,
      verdict,conclusion,
      missing:needed || data.missing,
      evidence:focus || data.missing
    };
    const source = findSource(list(sources),prompt,item);
    if (source) item.evidence += ' ' + sourceNote(source,item);
    // Only known, self-contained passages get a drafted replacement. Retain
    // exact paragraph offsets for the host's stamp, text and link checks.
    const validRange = selection && [selection.paragraph,selection.start,selection.end].every(Number.isInteger) &&
      selection.paragraph >= 0 && selection.start >= 0 && selection.end - selection.start === original.length;
    let edit = topic === 'battery' && original === '完成中试验证的固态电池适合先做小批试用。'
      ? '中试验证完成后，若试用产品的规格和目标工况已被验证覆盖，可先做小批试用。'
      : data.edit;
    if (topic === 'battery' && /^完成中试验证的固态电池适合先做小批试用。是否扩大生产/.test(original) && edit) {
      if (angle === 'evidence') edit = '中试通过的产品可在已验证的工况内安排小批试用。评估扩产时，应按同一规格和批次核对投料、合格品产出、返工成本及客户复验结果，再判断良率、单位成本和可靠性是否满足要求。';
      if (angle === 'decision') edit = '建议企业与客户先核对中试覆盖的使用条件，约定验收人和暂停试用的情形，再放行小批试用。出现超出验证范围的异常时先停用复验。扩产需根据连续批次的良率、单位成本和可靠性另行审议。';
    }
    if (topic === 'delivery' && edit && check!=='threshold' && check!=='rates' && angle === 'challenge' && /医疗急送/.test(original) && /园区配送/.test(original)) {
      edit = '首批试点宜选择签收记录可回查、交接责任明确且具备异常改派能力的线路。若医疗急送和园区配送均满足条件，先明确试点目标，再分别对照现有地面方案，比较急件延误和园区高峰积压的改善空间。';
    }
    const known = !issue && curated(original,angle);
    if (known) edit = known.rewrite ? known.rewrite(original) : '';
    else if(edit && original!==paragraph && paragraph && opts.containingText && original.length < paragraph.length){
      if(topic==='battery' && /^完成中试验证的固态电池适合先做小批试用。?$/.test(original)){
        edit='中试验证完成后，若试用产品的规格和目标工况已被验证覆盖，可先做小批试用'+(original.endsWith('。')?'。':'');
      }else edit='';
    }
    const replace = !opts.free && !opts.readOnly && !isFragment && validRange && edit && edit !== original;
    const advice = isFragment && !opts.free ? '请先核对这处文字所在的完整判断。' + response :
      topic === 'pending' ? response : edit || response;
    item.plans = [replace ?
      {kind:'replace',name:'预览局部改写',value:edit,original,selection:{...selection},effect:'只改这段原文。修改表述后，仍需核对待补的材料。'} :
      {kind:'supplement',name:'查看建议',value:advice,effect:'供修改时参考，保留原文。'}];
    if (known) item.question = known.ask;
    item.issue = !!issue;
    item.review = review(item,sources);
    return [item];
  }

  function reply(question,item={},sources=[]) {
    const q = str(question);
    if(/专利申请反映/.test(item.original||'') && /同族|去重|法律状态|何时转化|怎么核/.test(q))return '用最早优先权和同族标识汇总申请，分开统计申请件和独立专利族，再查每个专利族的有效状态。技术成熟度还要回到样品测试与外部复验。';
    const rows = list(sources);
    const topic = item.topic;
    if (/来源|原文|附件|出处|引用|哪(一)?[篇条份]|第\s*\d+\s*[篇条份]|\[\d+\]|材料|条例|台账|链接/.test(q)) {
      const source = findSource(rows,q,item);
      if (!source) return (rows.length ? '所选材料中没有这个编号。' : '当前没有选定可回查的材料。') + (item.missing || '请先提供原始记录。');
      return '依据 [' + (rows.indexOf(source)+1) + '] ' + sourceNote(source,item);
    }
    if (topic === 'battery' && /专利|论文/.test(q)) return '专利和论文可以标出研发方向。请把它们对应到具体产品，再核对同一规格的验证记录，避免从研发数量推断交付能力。';
    if (topic === 'delivery' && /怎么算|分母|公式|未签收|取消/.test(q)) return '建议按约定时限内签收的订单数除以同一统计期内应完成的订单数。到期未签收的订单保留在分母里，另行说明取消和改派的计入规则。';
    if (topic === 'delivery' && /多少|下限|阈值|达标线/.test(q)) return '先核对服务承诺、现有地面配送表现和异常接续能力。具体达标线由业务方签认，不能从模拟订单推定。';
    const focus = promptFocus(q,topic);
    if (focus) return focus + (item.missing || '');
    if (/还缺|补什么|如何验证|怎么验证|证据|数据|依据|补充/.test(q)) return '建议优先补齐这些记录。' + (item.missing || item.evidence || '请给出一条可回查的原始观察。');
    if (/风险|反例|反方|不成立|例外|推翻|质疑/.test(q)) return item.no || '请找出相同条件下出现相反结果的情况。';
    if (/正方|为什么支持|赞成|支持的理由/.test(q)) return item.yes || item.response || '请先明确要保留的判断。';
    if (/修订|换个说法|改写|怎么改|表述/.test(q)) return item.plans?.[0]?.value || item.response || '请选定要修改的完整判断。';
    if (/观点|结论|保留|立场|判断|怎么看/.test(q)) return item.conclusion || item.response || '请先选定需要论证的判断。';
    return item.response || item.conclusion || '请补充具体判断和适用场景。';
  }
  window.ReadingCases = {build,reply,review,ask};
})();
