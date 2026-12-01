window.__ModuleLoader__.load({
  id: '@local/harness-model-requests',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const id = 'harness-model-requests';

    const labels = {
      zh: {
        title: '模型请求', request: '请求', turn: '轮', step: '步', attempt: '尝试',
        input: '输入 JSON', output: '输出 JSON', copy: '复制 JSON', copied: '已复制',
        copyError: '复制失败，可选中文字后手动复制', load: '正在读取会话记录…',
        error: '无法读取会话记录', retry: '重试', empty: '这段会话还没有模型调用。',
        running: '进行中', complete: '已完成', errorStatus: '失败', interrupted: '中断',
        unknown: '输出未记录', titleCall: '会话标题', compaction: '上下文压缩',
        missingInput: '会话日志未保留这次调用的完整输入。',
        missingOutput: '会话日志未保留这次调用的完整输出。',
        pendingOutput: '等待模型输出…', search: '筛选请求', noMatches: '没有匹配的请求。',
        wrap: '自动换行', partial: '加载早期会话记录后可查看完整输入。',
        partialOutput: '这里显示会话日志保留的辅助调用结果。',
        tree: '树形', raw: '原文', entries: '项', more: '再显示', length: '字符', string: '字符串',
        comparedWith: '对比', added: '新增', additionCount: '处新增', noAdditions: '没有新增节点',
        onlyAdditions: '只看新增', requestList: '请求列表',
        billing: 'Token 与费用', billingSettings: '计费设置', peak: '高峰', offPeak: '空闲',
        cached: '输入 · 缓存命中', uncached: '输入 · 缓存未命中', generated: '输出',
        tokenCount: 'Token 数', unitPrice: '元 / 百万 Token', estimate: '预估费用', total: '合计',
        noUsage: '会话记录没有提供此请求的 Token 用量。',
        pendingUsage: '正在等待模型返回 Token 用量…',
        noRate: '此模型没有匹配的本地计费规则。',
        billingNote: '按北京时间的请求开始时段估算，仅含模型 Token 费用。',
        priceSchedule: '工作日高峰时段（北京时间）',
        scheduleHint: '逗号分隔，例如 09:00-12:00, 14:00-18:00。留空表示全天按空闲价。',
        useHolidays: '内置中国节假日按空闲价（2026–2027 年）',
        extraDays: '额外空闲日期', datesHint: '可用逗号或换行分隔，支持 YYYY-MM-DD 或 YYYY-MM-DD..YYYY-MM-DD。',
        settingsNote: '设置仅保存在这台设备上。周末全天按空闲价。',
        save: '保存', cancel: '取消', reset: '恢复默认', invalidPrice: '请填写非负单价。',
        invalidSchedule: '请填写有效的时段，起始时间需早于结束时间。',
        invalidDates: '请检查空闲日期的格式和范围。',
        saveFailed: '无法保存本地计费设置。',
      },
      en: {
        title: 'Model requests', request: 'Request', turn: 'Turn', step: 'step', attempt: 'attempt',
        input: 'Input JSON', output: 'Output JSON', copy: 'Copy JSON', copied: 'Copied',
        copyError: 'Copy failed. Select and copy the text manually.', load: 'Reading session history…',
        error: 'Could not read session history', retry: 'Retry', empty: 'There are no model calls in this session yet.',
        running: 'Running', complete: 'Completed', errorStatus: 'Failed', interrupted: 'Interrupted',
        unknown: 'Output unavailable', titleCall: 'Session title', compaction: 'Context compaction',
        missingInput: 'The session log does not contain the complete input for this call.',
        missingOutput: 'The session log does not contain the complete output for this call.',
        pendingOutput: 'Waiting for model output…', search: 'Filter requests', noMatches: 'No matching requests.',
        wrap: 'Wrap lines', partial: 'Load earlier session history to see the full input.',
        partialOutput: 'This shows the auxiliary call result retained in the session log.',
        tree: 'Tree', raw: 'Raw', entries: 'entries', more: 'Show next', length: 'characters', string: 'String',
        comparedWith: 'Compared with', added: 'Added', additionCount: 'added', noAdditions: 'No new nodes',
        onlyAdditions: 'Only additions', requestList: 'Request list',
        billing: 'Tokens and cost', billingSettings: 'Pricing settings', peak: 'Peak', offPeak: 'Off-peak',
        cached: 'Input · cache hit', uncached: 'Input · cache miss', generated: 'Output',
        tokenCount: 'Tokens', unitPrice: 'CNY / million tokens', estimate: 'Estimated cost', total: 'Total',
        noUsage: 'The session log has no token usage for this request.',
        pendingUsage: 'Waiting for the model to report token usage…',
        noRate: 'No local pricing rule matches this model.',
        billingNote: 'Uses the request start time in Beijing and estimates model token charges only.',
        priceSchedule: 'Weekday peak hours (Beijing time)',
        scheduleHint: 'Separate ranges with commas, e.g. 09:00-12:00, 14:00-18:00. Leave blank for off-peak all day.',
        useHolidays: 'Apply off-peak rates on built-in Chinese holidays (2026–2027)',
        extraDays: 'Extra off-peak dates', datesHint: 'Separate with commas or new lines. Use YYYY-MM-DD or YYYY-MM-DD..YYYY-MM-DD.',
        settingsNote: 'Settings are stored on this device. Weekends use off-peak prices.',
        save: 'Save', cancel: 'Cancel', reset: 'Restore defaults', invalidPrice: 'Enter a nonnegative price.',
        invalidSchedule: 'Enter valid time ranges with the start before the end.',
        invalidDates: 'Check the off-peak date formats and ranges.',
        saveFailed: 'Could not save local pricing settings.',
      },
    };

    // Stable call keys survive the transition from a live step to a durable settlement.
    function collectCalls(entries) {
      const rows = [];
      const compactions = new Map();
      let header, step, run, title;
      const open = (event) => {
        const { turn, step: number } = step.data;
        const ordinal = (run?.ordinal ?? 0) + 1;
        run = {
          key: `${step.seq}:${ordinal}`, kind: 'chat', turn, step: number, ordinal,
          cut: event.seq, time: step.time, config: header?.config, status: 'running',
        };
        rows.push(run);
        return run;
      };
      const settle = (event, status, output) => {
        const call = run?.status === 'running' ? run : open(event);
        // Transient chunk seqs can be shared with the last committed event.
        call.cut = event.seq;
        call.config = header?.config;
        call.status = status;
        call.output = output;
        call.live = undefined;
        return call;
      };
      for (const { event, type } of entries) {
        const { data } = event;
        switch (event.type) {
          case 'request/header': header = data.header; break;
          case 'step/start': step = event; run = undefined; break;
          case 'assistant/live-chunk': {
            if (!step || type !== 'transient') break;
            const call = run?.status === 'running' ? run : open(event);
            call.cut = event.seq + 1;
            (call.live ??= []).push({ time: event.time, chunk: data.chunk });
            break;
          }
          case 'assistant/message':
            if (step) settle(event, data.interrupted ? 'interrupted' : 'complete', {
              message: data.message, usage: data.usage, interrupted: data.interrupted,
              stream: data.stream,
            });
            break;
          case 'assistant/attempt':
            if (step) {
              const finish = data.stream?.findLast((record) => record.chunk?.type === 'finish')?.chunk;
              const status = finish?.finish?.kind === 'aborted' ? 'interrupted' : 'errorStatus';
              settle(event, status, { stream: data.stream });
            }
            break;
          case 'llm/retry':
            if (step && run?.status === 'errorStatus') {
              run.output = { ...run.output, retry: data };
            }
            break;
          case 'step/end':
            if (step && run?.status === 'running') run.status = 'interrupted';
            step = undefined;
            break;
          case 'turn/end':
            if (data.reason?.error && run?.status === 'errorStatus') {
              run.output = { ...run.output, error: data.reason.error };
            }
            break;
          case 'session/title-llm-request':
            title = {
              key: `title:${event.seq}`, kind: 'titleCall', time: event.time, config: data.route,
              status: 'unknown', titleProvider: data.titleProvider,
              input: {
                ...data.route, system: data.system, messages: data.messages, maxTokens: data.maxTokens,
                reasoningEffort: data.reasoningEffort, purpose: 'session-title',
              },
            };
            rows.push(title);
            break;
          case 'session/title':
            if (title && data.source?.kind === 'provider' && data.source.provider === title.titleProvider) {
              title.output = { title: data.title, source: data.source };
              title.status = 'complete';
              title = undefined;
            }
            break;
          case 'compaction/start': {
            const call = {
              key: `compact:${event.seq}`, kind: 'compaction', time: event.time,
              turn: data.turn, status: 'running',
            };
            compactions.set(data.compactionId, call);
            rows.push(call);
            break;
          }
          case 'compaction/summary': {
            const call = compactions.get(data.compactionId);
            if (!call) break;
            call.config = { provider: data.provider, model: data.model };
            call.output = { rawOutput: data.rawOutput, summary: data.summary, usage: data.usage };
            break;
          }
          case 'compaction/end': {
            const call = compactions.get(data.compactionId);
            if (!call) break;
            call.status = data.error ? 'errorStatus' : 'complete';
            if (data.error) call.output = { ...call.output, error: data.error };
            compactions.delete(data.compactionId);
            break;
          }
        }
      }
      if (step && !run) {
        open({ seq: entries.at(-1).event.seq + 1 }).preparing = true;
      }
      let number = 0;
      for (const row of rows) if (row.kind === 'chat') row.number = ++number;
      return rows;
    }

    function surfaceMessage(event) {
      switch (event.type) {
        case 'user/message': return event.data;
        case 'tool/result': return event.data.message;
        case 'system/message':
        case 'developer/message':
        case 'assistant/message':
          return event.data.message?.content?.length ? event.data.message : null;
        default: return null;
      }
    }

    // Rebuild only the selected call, keeping its prefix independent of later calls.
    function reconstructInput(entries, cut, sessionId) {
      const nodes = [];
      const messages = new Map();
      const headers = new Map();
      let header;
      let baseline;
      let updates = [];
      let declared = new Map();
      let available = new Set();
      for (const { event, type } of entries) {
        if (event.seq >= cut) break;
        if (type === 'transient') continue;
        const { data, seq, surfaceOp } = event;
        if (event.type === 'request/header') {
          header = data.header;
          const tools = header.tools ?? [];
          headers.set(seq, tools);
          const redeclared = tools.some((tool) => {
            const prior = declared.get(tool.name);
            return prior && JSON.stringify(prior) !== JSON.stringify(tool);
          });
          if (!baseline || data.reason === 'series' || data.startsSeries || redeclared) {
            baseline = tools;
            updates = [];
            declared = new Map(tools.map((tool) => [tool.name, tool]));
            available = new Set(declared.keys());
          }
        } else if (event.type === 'developer/message') {
          const additions = [];
          for (const block of data.message.content) {
            if (block.type === 'tool-addition') {
              const definition = headers.get(data.headerSeq)?.find((tool) => tool.name === block.toolName);
              if (!definition) return null;
              additions.push(definition);
              declared.set(block.toolName, definition);
              available.add(block.toolName);
            } else if (block.type === 'tool-removal') {
              available.delete(block.toolName);
            }
          }
          updates.push({ messageId: data.message.id, additions });
        } else if (event.type === 'image/offload') {
          for (const { seq: target, imageIndexes } of data.targets) {
            const message = messages.get(target);
            if (!message) return null;
            const indexes = new Set(imageIndexes);
            let image = 0;
            messages.set(target, {
              ...message,
              content: message.content.map((block) =>
                block.type === 'image' && indexes.has(image++) ? { ...block, offloaded: true } : block),
            });
          }
        }
        if (!surfaceOp) continue;
        const message = surfaceMessage(event);
        if (surfaceOp === 'append') {
          nodes.push(seq);
        } else {
          const start = nodes.indexOf(surfaceOp.startSeq);
          const end = nodes.indexOf(surfaceOp.endSeq);
          if (start < 0 || end < start) return null;
          nodes.splice(start, end - start + 1, seq);
        }
        messages.set(seq, message);
      }
      if (!header) return null;
      const tools = header.tools ?? [];
      const sameActive = tools.length === available.size && tools.every((tool) => available.has(tool.name));
      return {
        ...header.config,
        messages: nodes.map((seq) => messages.get(seq)).filter(Boolean),
        toolHistory: sameActive ? { tools: baseline, updates } : { tools, updates: [] },
        tools: header.tools,
        sessionId,
      };
    }

    function previousStep(calls, active) {
      if (active?.kind !== 'chat') return null;
      const index = calls.indexOf(active);
      for (let i = index - 1; i >= 0; i--) {
        const call = calls[i];
        if (call.kind === 'chat' && !call.preparing &&
            (call.turn !== active.turn || call.step !== active.step)) return call;
      }
      return null;
    }

    function uniqueIdentityIndex(items, key) {
      const index = new Map();
      for (const item of items) {
        const value = item?.[key];
        if (typeof value !== 'string' || value.length === 0 || index.has(value)) return null;
        index.set(value, item);
      }
      return index;
    }

    const missing = Symbol('missing JSON node');
    const addedNode = { added: true, count: 1 };

    function matchPreviousArray(previous, current) {
      for (const key of ['id', 'messageId', 'name']) {
        const indexed = uniqueIdentityIndex(previous, key);
        if (indexed && uniqueIdentityIndex(current, key)) {
          return current.map((item) => indexed.has(item[key]) ? indexed.get(item[key]) : missing);
        }
      }

      // Match unchanged entries before pairing edits, so insertions do not shift existing nodes.
      const positions = new Map();
      previous.forEach((item, index) => {
        let group = positions.get(item);
        if (!group) positions.set(item, group = []);
        group.push(index);
      });
      const used = new Set();
      const matched = current.map((item) => {
        const index = positions.get(item)?.pop();
        if (index === undefined) return missing;
        used.add(index);
        return item;
      });
      const unmatched = previous.filter((_, index) => !used.has(index));
      let next = 0;
      return matched.map((item) => item === missing && next < unmatched.length
        ? unmatched[next++] : item);
    }

    // Count each new subtree once and retain the paths needed to reveal it in the tree.
    function findAdditions(previous, current) {
      if (previous === missing) return addedNode;
      if (previous === current || previous === null || current === null ||
          typeof previous !== 'object' || typeof current !== 'object') return null;

      const array = Array.isArray(current);
      if (array !== Array.isArray(previous)) return null;
      const siblings = array ? matchPreviousArray(previous, current) : null;
      const children = new Map();
      let count = 0;
      for (const [key, value] of Object.entries(current)) {
        if (!array && value === undefined) continue;
        const prior = array ? siblings[Number(key)]
          : Object.hasOwn(previous, key) && previous[key] !== undefined ? previous[key] : missing;
        const difference = findAdditions(prior, value);
        if (!difference) continue;
        children.set(array ? Number(key) : key, difference);
        count += difference.count;
      }
      return count ? { count, children } : null;
    }

    const pricingKey = `${id}:pricing:v1`;
    const modelNames = ['deepseek-flash', 'deepseek-v4-pro'];
    const rateKinds = ['cached', 'uncached', 'generated'];
    const periods = ['offPeak', 'peak'];
    const defaultPricing = {
      rates: {
        'deepseek-flash': { offPeak: [0.02, 1, 4], peak: [0.04, 2, 8] },
        'deepseek-v4-pro': { offPeak: [0.15, 4.5, 13.5], peak: [0.30, 9, 27] },
      },
      hours: '09:00-12:00, 14:00-18:00',
      useHolidays: true,
      extraDays: '',
    };
    // Date ranges from the State Council's 2026 and 2027 holiday notices.
    const holidays = [
      ['2026-01-01', '2026-01-03'], ['2026-02-15', '2026-02-23'],
      ['2026-04-04', '2026-04-06'], ['2026-05-01', '2026-05-05'],
      ['2026-06-19', '2026-06-21'], ['2026-09-25', '2026-09-27'],
      ['2026-10-01', '2026-10-07'], ['2027-01-01', '2027-01-03'],
      ['2027-02-05', '2027-02-13'], ['2027-04-03', '2027-04-05'],
      ['2027-05-01', '2027-05-05'], ['2027-06-09', '2027-06-09'],
      ['2027-09-15', '2027-09-15'], ['2027-10-01', '2027-10-07'],
    ];
    const beijingClock = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
      weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    });
    const tokenNumber = new Intl.NumberFormat();
    const yuan = new Intl.NumberFormat('zh-CN', {
      style: 'currency', currency: 'CNY', minimumFractionDigits: 2, maximumFractionDigits: 8,
    });

    function parseHours(text) {
      const ranges = [];
      for (const range of text.split(/[,，]/).map((part) => part.trim()).filter(Boolean)) {
        const match = /^(\d{2}):(\d{2})\s*-\s*(\d{2}):(\d{2})$/.exec(range);
        if (!match) return null;
        const [startHour, startMinute, endHour, endMinute] = match.slice(1).map(Number);
        const start = startHour * 60 + startMinute;
        const end = endHour * 60 + endMinute;
        if (startHour > 23 || endHour > 24 || startMinute > 59 || endMinute > 59 ||
            end > 1440 || start >= end) return null;
        ranges.push([start, end]);
      }
      return ranges;
    }

    function parseDays(text) {
      const validDay = (day) => /^\d{4}-\d{2}-\d{2}$/.test(day) &&
        Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
      const ranges = [];
      for (const part of text.split(/[,，\n]/).map((item) => item.trim()).filter(Boolean)) {
        const days = part.split('..').map((item) => item.trim());
        const [start, end = start] = days;
        if (days.length > 2 || !validDay(start) || !validDay(end) || start > end) return null;
        ranges.push([start, end]);
      }
      return ranges;
    }

    function validatePricing(draft) {
      const rates = {};
      for (const model of modelNames) {
        rates[model] = {};
        for (const period of periods) {
          const prices = draft?.rates?.[model]?.[period];
          if (!Array.isArray(prices) || prices.length !== rateKinds.length || prices.some((price) =>
            !['string', 'number'].includes(typeof price) || !String(price).trim() ||
            !Number.isFinite(Number(price)) || Number(price) < 0)) return { error: 'invalidPrice' };
          rates[model][period] = prices.map(Number);
        }
      }
      if (typeof draft.hours !== 'string' || !parseHours(draft.hours)) return { error: 'invalidSchedule' };
      if (typeof draft.extraDays !== 'string' || !parseDays(draft.extraDays)) return { error: 'invalidDates' };
      return { value: { rates, hours: draft.hours, useHolidays: draft.useHolidays === true, extraDays: draft.extraDays } };
    }

    function readPricing() {
      try {
        return validatePricing(JSON.parse(localStorage.getItem(pricingKey))).value ?? defaultPricing;
      } catch {
        return defaultPricing;
      }
    }

    function billingPeriod(time, pricing) {
      if (!Number.isFinite(time)) return null;
      const parts = Object.fromEntries(beijingClock.formatToParts(time).map(({ type, value }) => [type, value]));
      const date = `${parts.year}-${parts.month}-${parts.day}`;
      const dates = [...(pricing.useHolidays ? holidays : []), ...parseDays(pricing.extraDays)];
      const minute = Number(parts.hour) * 60 + Number(parts.minute);
      const dayOff = ['Sat', 'Sun'].includes(parts.weekday) || dates.some(([start, end]) => start <= date && date <= end);
      return !dayOff && parseHours(pricing.hours).some(([start, end]) => start <= minute && minute < end)
        ? 'peak' : 'offPeak';
    }

    function requestBilling(call, pricing) {
      const usage = call.output?.usage ?? (call.output?.stream ?? call.live)
        ?.findLast(({ chunk }) => chunk?.type === 'usage')?.chunk.usage;
      const model = call.config?.model ?? call.output?.message?.source?.model;
      const rateModel = ['deepseek-v4-flash', 'deepseek-v4-flash-vision-exp'].includes(model)
        ? 'deepseek-flash' : model;
      const period = billingPeriod(call.time, pricing);
      const rates = period && Object.hasOwn(pricing.rates, rateModel) ? pricing.rates[rateModel][period] : null;
      const { inputTokens, outputTokens, cacheReadTokens = 0, cacheWriteTokens = 0 } = usage ?? {};
      const counts = [cacheReadTokens, inputTokens + cacheWriteTokens, outputTokens];
      if (!counts.every((count) => Number.isSafeInteger(count) && count >= 0)) return { model, period };
      const amounts = rates?.map((rate, index) => counts[index] / 1_000_000 * rate);
      return { model, period, counts, rates, amounts };
    }

    async function readPrefix(remote, address, beforeSeq, signal) {
      const pages = [];
      let throughSeq;
      while (beforeSeq > 0) {
        const response = await remote.session.page({ address, beforeSeq, throughSeq, maxMessages: 100 }, signal);
        if (!response.ok) throw response.error;
        const page = response.value;
        if (!page.records.length || page.records[0].event.seq >= beforeSeq ||
            page.records.at(-1).event.seq !== beforeSeq - 1) {
          throw new Error('Session history is incomplete');
        }
        pages.push(page.records);
        beforeSeq = page.records[0].event.seq;
        throughSeq = page.cursor;
      }
      return pages.reverse().flat();
    }

    const css = `
      .hmr { display:flex; flex-direction:column; flex:1; min-height:0; height:100%; min-width:0; box-sizing:border-box; padding-bottom:var(--dsh-composer-height,152px); overflow:hidden; color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-base); font-size:13px }
      .hmr button,.hmr input { font:inherit; color:inherit }
      .hmr button { cursor:pointer; background:none; border:0 }
      .hmr button:hover { background:var(--dsw-alias-interactive-bg-hover) }
      .hmr button:focus-visible,.hmr input:focus-visible,.hmr pre:focus-visible,.hmr-list:focus-visible { outline:2px solid var(--dsw-alias-brand-primary-new-colorprimary-new-color); outline-offset:-2px }
      .hmr-toolbar,.hmr-detailbar { display:flex; align-items:center; flex-wrap:wrap; gap:8px; min-height:44px; padding:4px 12px; border-bottom:1px solid var(--dsw-alias-border-l2); box-sizing:border-box }
      .hmr-toolbar input { width:min(240px,75%); background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l2); border-radius:6px; padding:5px 8px }
      .hmr-body { display:grid; grid-template-columns:minmax(180px,28%) minmax(0,1fr); grid-template-rows:minmax(0,1fr); flex:1; min-height:0 }
      .hmr-list { overflow:hidden auto; overscroll-behavior-y:contain; scrollbar-gutter:stable; scrollbar-width:auto; scrollbar-color:auto; border-right:1px solid var(--dsw-alias-border-l2); min-height:0; min-width:0 }
      .hmr-list::-webkit-scrollbar { width:10px }
      .hmr-list::-webkit-scrollbar-track { background:var(--dsw-alias-bg-layer-2) }
      .hmr-list::-webkit-scrollbar-thumb { border:2px solid var(--dsw-alias-bg-layer-2); border-radius:8px; background:var(--dsw-alias-scrollbar-bg-l2,var(--dsw-alias-label-tertiary)) }
      .hmr-list::-webkit-scrollbar-thumb:hover,.hmr-list::-webkit-scrollbar-thumb:active { background:var(--dsw-alias-scrollbar-hover-l2,var(--dsw-alias-label-secondary)) }
      .hmr-row { width:100%; text-align:start; display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; padding:8px 12px; border-bottom:1px solid var(--dsw-alias-border-l2)!important; border-left:2px solid transparent!important }
      .hmr-row[aria-pressed=true] { background:var(--dsw-alias-interactive-bg-active); border-left-color:var(--dsw-alias-brand-primary-new-colorprimary-new-color)!important }
      .hmr-row strong,.hmr-muted { overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
      .hmr-muted,.hmr-status { color:var(--dsw-alias-label-secondary); font-size:12px }
      .hmr-status[data-status=errorStatus] { color:var(--dsw-alias-state-error-primary) }
      .hmr-status[data-status=running] { color:var(--dsw-alias-brand-primary-new-colorprimary-new-color) }
      .hmr-detail { display:flex; flex-direction:column; min-width:0; min-height:0 }
      .hmr-detailbar button,.hmr-action { padding:5px 8px; border-radius:4px }
      .hmr-detailbar button[aria-pressed=true] { color:var(--dsw-alias-brand-primary-new-colorprimary-new-color); background:var(--dsw-alias-interactive-bg-active) }
      .hmr-spacer { flex:1 }
      .hmr-code { overflow:auto; min-height:0; flex:1; padding:12px 16px; background:var(--dsw-alias-markdown-code-block); margin:0; tab-size:2; font:12px/1.55 ui-monospace,monospace; user-select:text }
      .hmr-code[data-wrap=true] { white-space:pre-wrap; overflow-wrap:anywhere }
      .hmr-tree { white-space:pre }
      .hmr-tree[data-wrap=true] { white-space:pre-wrap }
      .hmr-node { min-width:0 }
      .hmr-node-line { min-height:22px }
      .hmr-node-value { padding-inline-start:19px }
      .hmr-tree .hmr-disclosure,.hmr-tree .hmr-more { font:inherit; text-align:start; border-radius:4px; padding:2px 4px; max-width:100% }
      .hmr-chevron { display:inline-block; width:15px; color:var(--dsw-alias-label-secondary) }
      .hmr-node-key { color:var(--dsw-alias-brand-primary-new-colorprimary-new-color) }
      .hmr-node-count { color:var(--dsw-alias-label-secondary); margin-inline-start:7px }
      .hmr-node-children { margin:0 0 2px 10px; padding-inline-start:10px; border-inline-start:1px solid var(--dsw-alias-border-l2) }
      .hmr-tree .hmr-more { color:var(--dsw-alias-brand-primary-new-colorprimary-new-color) }
      .hmr-comparison { display:flex; align-items:center; flex-wrap:wrap; gap:6px 10px; padding:5px 12px; border-bottom:1px solid var(--dsw-alias-border-l2) }
      .hmr-comparison button { padding:3px 8px; border:1px solid var(--dsw-alias-border-l2); border-radius:4px }
      .hmr-comparison button[aria-pressed=true],.hmr-node-line[data-added=true] { background:var(--dsw-alias-state-success-tertiary) }
      .hmr-addition { margin-inline-start:8px; color:var(--dsw-alias-state-success-primary) }
      .hmr button.hmr-settings,.hmr-dialog button { padding:5px 10px; border:1px solid var(--dsw-alias-border-l2); border-radius:6px }
      .hmr button.hmr-settings { margin-inline-start:auto }
      .hmr-billing { overflow:auto; flex:1; min-height:0; padding:16px; font-variant-numeric:tabular-nums }
      .hmr-billing-heading { display:flex; align-items:baseline; gap:10px; flex-wrap:wrap; margin-bottom:12px }
      .hmr-billing-heading strong { font-size:16px }
      .hmr-billing-note { color:var(--dsw-alias-label-secondary) }
      .hmr-table { width:100%; border-collapse:collapse; text-align:start }
      .hmr-table th,.hmr-table td { padding:8px; border-bottom:1px solid var(--dsw-alias-border-l2); text-align:start }
      .hmr-billing .hmr-table :is(th,td):not(:first-child) { text-align:end }
      .hmr-table thead { color:var(--dsw-alias-label-secondary) }
      .hmr-table tfoot { font-weight:600 }
      .hmr-dialog { color:var(--dsw-alias-label-primary); background:var(--dsw-alias-bg-base); border:1px solid var(--dsw-alias-border-l2); border-radius:12px; width:min(580px,calc(100vw - 32px)); max-height:calc(100dvh - 32px); padding:20px; box-sizing:border-box; overflow:auto }
      .hmr-dialog::backdrop { background:var(--dsw-alias-bg-module-platform, #0005) }
      .hmr-dialog h2 { margin:0; font-size:16px }
      .hmr-dialog p { margin:6px 0 10px }
      .hmr-dialog label.hmr-field { display:grid; gap:4px; margin-top:12px }
      .hmr-dialog input:not([type=checkbox]),.hmr-dialog textarea { box-sizing:border-box; width:100%; font:inherit; color:inherit; background:var(--dsw-alias-bg-layer-1); border:1px solid var(--dsw-alias-border-l2); border-radius:5px; padding:5px 7px }
      .hmr-dialog textarea { resize:vertical }
      .hmr-dialog .hmr-actions { display:flex; gap:8px; justify-content:flex-end; margin-top:14px }
      .hmr-dialog .hmr-save { color:var(--dsw-alias-brand-primary-new-colorprimary-new-color); background:var(--dsw-alias-interactive-bg-active) }
      .hmr-dialog .hmr-error { color:var(--dsw-alias-state-error-primary) }
      .hmr-message { padding:12px; color:var(--dsw-alias-label-secondary) }
      @media(max-width:760px) { .hmr-body { grid-template-columns:minmax(0,1fr); grid-template-rows:minmax(90px,27%) minmax(0,1fr) } .hmr-list { border-right:0; border-bottom:1px solid var(--dsw-alias-border-l2) } }
    `;

    const pageSize = 50;
    const stringPreviewLength = 180;

    function PricingDialog({ pricing, save, close, t }) {
      const [draft, setDraft] = React.useState(pricing);
      const [error, setError] = React.useState(null);
      const dialog = React.useRef(null);
      React.useEffect(() => { dialog.current.showModal(); }, []);
      const update = (key, value) => setDraft((current) => ({ ...current, [key]: value }));
      const setRate = (model, period, index, value) => setDraft((current) => ({
        ...current,
        rates: {
          ...current.rates,
          [model]: {
            ...current.rates[model],
            [period]: current.rates[model][period].map((rate, i) => i === index ? value : rate),
          },
        },
      }));
      const submit = (event) => {
        event.preventDefault();
        const result = validatePricing(draft);
        if (result.error) {
          setError(result.error);
          return;
        }
        try {
          localStorage.setItem(pricingKey, JSON.stringify(result.value));
          save(result.value);
          dialog.current.close();
        } catch {
          setError('saveFailed');
        }
      };
      const titleId = React.useId();
      const priceRows = modelNames.flatMap((model) => periods.map((period) => {
        const fields = rateKinds.map((kind, index) => h('td', { key: kind },
          h('input', {
            type: 'number', min: '0', step: 'any', inputMode: 'decimal',
            'aria-label': `${model} ${t(period)} ${t(kind)}`,
            value: draft.rates[model][period][index],
            onChange: (event) => setRate(model, period, index, event.target.value),
          })));
        return h('tr', { key: `${model}:${period}` },
          h('th', { scope: 'row' }, model, ' · ', t(period)), fields);
      }));
      return h('dialog', { className: 'hmr-dialog', ref: dialog, onClose: close, 'aria-labelledby': titleId },
        h('form', { onSubmit: submit, noValidate: true },
          h('h2', { id: titleId }, t('billingSettings')),
          h('p', { className: 'hmr-billing-note' }, t('settingsNote')),
          h('table', { className: 'hmr-table' },
            h('thead', null, h('tr', null, [t('unitPrice'), ...rateKinds.map(t)].map((label) =>
              h('th', { key: label, scope: 'col' }, label)))),
            h('tbody', null, priceRows)),
          h('label', { className: 'hmr-field' }, t('priceSchedule'),
            h('input', { value: draft.hours, onChange: (event) => update('hours', event.target.value) }),
            h('small', { className: 'hmr-billing-note' }, t('scheduleHint'))),
          h('p', null, h('label', null, h('input', {
            type: 'checkbox', checked: draft.useHolidays,
            onChange: (event) => update('useHolidays', event.target.checked),
          }), ' ', t('useHolidays'))),
          h('label', { className: 'hmr-field' }, t('extraDays'),
            h('textarea', { rows: 2, value: draft.extraDays, onChange: (event) => update('extraDays', event.target.value) }),
            h('small', { className: 'hmr-billing-note' }, t('datesHint'))),
          error && h('p', { className: 'hmr-error', role: 'alert' }, t(error)),
          h('div', { className: 'hmr-actions' },
            h('button', { type: 'button', onClick: () => { setDraft(defaultPricing); setError(null); } }, t('reset')),
            h('button', { type: 'button', onClick: () => dialog.current.close() }, t('cancel')),
            h('button', { type: 'submit', className: 'hmr-save' }, t('save')))));
    }

    function BillingView({ call, pricing, t }) {
      const { model, period, counts, rates, amounts } = requestBilling(call, pricing);
      const sum = (items) => items.reduce((total, amount) => total + amount, 0);
      const estimate = amounts && Number.isFinite(sum(amounts)) ? yuan.format(sum(amounts)) : '—';
      return h('div', { className: 'hmr-billing', tabIndex: 0, 'aria-label': t('billing') },
        h('div', { className: 'hmr-billing-heading' },
          h('span', null, t('estimate')), h('strong', null, estimate),
          h('span', { className: 'hmr-billing-note' }, [model, period && t(period)].filter(Boolean).join(' · '))),
        counts ? h('table', { className: 'hmr-table' },
          h('thead', null, h('tr', null, h('td'), ['tokenCount', 'unitPrice', 'estimate'].map((key) =>
            h('th', { key, scope: 'col' }, t(key))))),
          h('tbody', null, rateKinds.map((kind, index) => h('tr', { key: kind },
            h('th', { scope: 'row' }, t(kind)),
            h('td', null, tokenNumber.format(counts[index])),
            h('td', null, rates ? yuan.format(rates[index]) : '—'),
            h('td', null, amounts && Number.isFinite(amounts[index]) ? yuan.format(amounts[index]) : '—')))),
          h('tfoot', null, h('tr', null, h('th', { scope: 'row' }, t('total')),
            h('td', null, tokenNumber.format(sum(counts))), h('td', null, '—'), h('td', null, estimate))))
          : h('p', null, t(call.status === 'running' ? 'pendingUsage' : 'noUsage')),
        counts && !rates && h('p', null, t('noRate')),
        h('p', { className: 'hmr-billing-note' }, t('billingNote')));
    }

    const JsonNode = React.memo(function JsonNodeView({
      name, value, root = false, difference, onlyAdditions = false, t,
    }) {
      const [expanded, setExpanded] = React.useState(root || (onlyAdditions && !difference?.added));
      const [limit, setLimit] = React.useState(pageSize);
      const array = Array.isArray(value);
      const object = value !== null && typeof value === 'object';
      const keys = React.useMemo(() => object && !array
        ? Object.keys(value).filter((key) => value[key] !== undefined)
        : null, [array, object, value]);
      const count = array ? value.length : keys?.length ?? 0;
      const longString = typeof value === 'string' && value.length > stringPreviewLength;
      const field = name === undefined ? null : h(React.Fragment, null,
        h('span', { className: 'hmr-node-key' }, JSON.stringify(name)), ': ');
      const badge = !root && difference && h('span', { className: 'hmr-addition' },
        difference.added ? t('added') : `${difference.count} ${t('additionCount')}`);

      if ((!object || count === 0) && !longString) {
        return h('div', { className: 'hmr-node-line hmr-node-value', 'data-added': difference?.added },
          field, JSON.stringify(value ?? null), badge);
      }

      const preview = object
        ? array ? (expanded ? '[' : '[…]') : (expanded ? '{' : '{…}')
        : JSON.stringify(value.slice(0, stringPreviewLength)) + '…';
      const changedKeys = onlyAdditions && difference?.children ? [...difference.children.keys()] : null;
      const visibleCount = changedKeys?.length ?? count;
      const shown = Math.min(limit, visibleCount);

      return h('div', { className: 'hmr-node' },
        h('div', { className: 'hmr-node-line', 'data-added': difference?.added },
          h('button', {
            type: 'button', className: 'hmr-disclosure', 'aria-expanded': expanded,
            onClick: () => setExpanded(!expanded),
          },
          h('span', { className: 'hmr-chevron', 'aria-hidden': true }, expanded ? '▾' : '▸'),
          field, longString && expanded ? t('string') : preview,
          h('span', { className: 'hmr-node-count' },
            longString ? `${value.length} ${t('length')}` : `${count} ${t('entries')}`),
          badge)),
        expanded && (longString
          ? h('div', { className: 'hmr-node-children' }, JSON.stringify(value))
          : h(React.Fragment, null,
            h('div', { className: 'hmr-node-children' },
              Array.from({ length: shown }, (_, index) => {
                const key = changedKeys ? changedKeys[index] : array ? index : keys[index];
                return h(JsonNode, {
                  key, name: key, value: value[key], t, difference: difference?.children?.get(key),
                  onlyAdditions: onlyAdditions && !difference?.added,
                });
              }),
              shown < visibleCount && h('button', {
                type: 'button', className: 'hmr-more', onClick: () => setLimit(limit + pageSize),
              }, `${t('more')} ${Math.min(pageSize, visibleCount - shown)} ${t('entries')}`)),
            h('div', { className: 'hmr-node-line hmr-node-value', 'aria-hidden': true }, array ? ']' : '}'))));
    });

    function RequestView({ eventSource, read, sessionId, t }) {
      const snapshot = React.useSyncExternalStore(
        React.useCallback((notify) => eventSource.subscribe(notify), [eventSource]),
        React.useCallback(() => eventSource.getSnapshot(), [eventSource]),
      );
      const firstSeq = snapshot.entries.find((entry) => entry.type !== 'transient')?.event.seq ?? 0;
      const [prefix, setPrefix] = React.useState(null);
      const [failure, setFailure] = React.useState(null);
      const [retry, setRetry] = React.useState(0);
      const loadedThrough = prefix?.at(-1)?.event.seq ?? -1;
      React.useEffect(() => {
        if (!snapshot.hasMore || firstSeq === 0 || loadedThrough >= firstSeq - 1) return;
        const controller = new AbortController();
        read(firstSeq, controller.signal).then(
          (records) => { if (!controller.signal.aborted) setPrefix(records); },
          (error) => { if (!controller.signal.aborted) setFailure(error); },
        );
        return () => controller.abort();
      }, [read, firstSeq, loadedThrough, snapshot.hasMore, retry]);

      const completeHistory = !snapshot.hasMore || firstSeq === 0 || loadedThrough >= firstSeq - 1;
      const entries = React.useMemo(() =>
        [...(prefix ?? []).filter(({ event }) => event.seq < firstSeq), ...snapshot.entries],
      [prefix, firstSeq, snapshot]);
      const calls = React.useMemo(() => collectCalls(entries), [entries]);
      const [selected, setSelected] = React.useState(null);
      const [query, setQuery] = React.useState('');
      const [face, setFace] = React.useState('input');
      const [format, setFormat] = React.useState('tree');
      const [onlyAdditions, setOnlyAdditions] = React.useState(false);
      const [wrap, setWrap] = React.useState(true);
      const [copy, setCopy] = React.useState(null);
      const [pricing, setPricing] = React.useState(readPricing);
      const [pricingOpen, setPricingOpen] = React.useState(false);
      const makeLabel = (call) => call.kind === 'chat'
        ? `${t('request')} #${call.number}` : t(call.kind);
      const position = (call) => call.kind === 'chat'
        ? `${t('turn')} ${call.turn} · ${t('step')} ${call.step}${call.ordinal > 1 ? ` · ${t('attempt')} ${call.ordinal}` : ''}`
        : (call.turn == null ? '' : `${t('turn')} ${call.turn}`);
      const visible = calls.filter((call) => [
        makeLabel(call), position(call), call.config?.model, call.config?.provider, t(call.status),
      ].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
      const active = visible.find((call) => call.key === selected) ?? visible.at(-1);
      const input = React.useMemo(() => {
        if (!active || face !== 'input') return null;
        if (active.input) return { ...active.input, sessionId };
        if (active.kind !== 'chat' || !completeHistory || active.preparing) return null;
        return reconstructInput(entries, active.cut, sessionId);
      }, [active, face, entries, completeHistory, sessionId]);
      const output = active?.output ?? (active?.live ? { stream: active.live } : null);
      const content = face === 'input' ? input : face === 'output' ? output : null;
      const prior = input && format === 'tree' ? previousStep(calls, active) : null;
      const comparison = React.useMemo(() => {
        if (!prior) return null;
        const priorInput = reconstructInput(entries, prior.cut, sessionId);
        return priorInput ? { difference: findAdditions(priorInput, input) } : null;
      }, [prior, entries, sessionId, input]);
      const filtered = Boolean(onlyAdditions && comparison?.difference);
      const raw = React.useMemo(() => content && format === 'raw'
        ? JSON.stringify(content, null, 2) : null, [content, format]);
      const copyKey = `${active?.key}:${face}`;
      const copyJson = async () => {
        try {
          await navigator.clipboard.writeText(raw ?? JSON.stringify(content, null, 2));
          setCopy({ key: copyKey, status: 'copied' });
        } catch {
          setCopy({ key: copyKey, status: 'copyError' });
        }
      };

      return h('section', {
        className: 'hmr', 'aria-label': t('title'), 'data-conversation-composer-overlay': '',
      },
        h('style', null, css),
        h('div', { className: 'hmr-toolbar' },
          h('input', {
            type: 'search', value: query, placeholder: t('search'), 'aria-label': t('search'),
            onChange: (event) => { setQuery(event.target.value); setCopy(null); },
          }),
          h('span', { className: 'hmr-muted' }, `${visible.length} / ${calls.length}`),
          !completeHistory && !failure && h('span', { className: 'hmr-muted', role: 'status' }, t('load')),
          !completeHistory && failure && h(React.Fragment, null,
            h('span', { className: 'hmr-muted', role: 'status', title: failure.message }, t('error')),
            h('button', { className: 'hmr-action', onClick: () => { setFailure(null); setRetry(retry + 1); } }, t('retry'))),
          h('button', {
            className: 'hmr-settings', type: 'button', onClick: () => setPricingOpen(true),
          }, t('billingSettings'))),
        pricingOpen && h(PricingDialog, { pricing, save: setPricing, close: () => setPricingOpen(false), t }),
        h('div', { className: 'hmr-body' },
          h('div', { className: 'hmr-list', role: 'region', tabIndex: 0, 'aria-label': t('requestList') },
            !visible.length && h('div', { className: 'hmr-message' },
              completeHistory ? t(calls.length ? 'noMatches' : 'empty') : t('load')),
            visible.map((call) => h('button', {
              key: call.key, className: 'hmr-row', 'aria-pressed': call.key === active?.key,
              onClick: () => { setSelected(call.key); setCopy(null); },
            },
            h('strong', null, makeLabel(call)),
            h('span', { className: 'hmr-status', 'data-status': call.status }, t(call.status)),
            h('span', { className: 'hmr-muted', title: call.config?.model },
              [position(call), call.config?.model].filter(Boolean).join(' · ')),
            h('time', { className: 'hmr-muted', dateTime: new Date(call.time).toISOString() },
              new Date(call.time).toLocaleTimeString())))),
          active && h('div', { className: 'hmr-detail' },
            h('div', { className: 'hmr-detailbar' },
              ['input', 'output', 'billing'].map((key) => h('button', {
                key, 'aria-pressed': key === face,
                onClick: () => { setFace(key); setCopy(null); },
              }, t(key))),
              h('span', { className: 'hmr-spacer' }),
              content && ['tree', 'raw'].map((key) => h('button', {
                key, 'aria-pressed': key === format, onClick: () => setFormat(key),
              }, t(key))),
              content && h('label', { className: 'hmr-muted' }, h('input', {
                type: 'checkbox', checked: wrap, onChange: (event) => setWrap(event.target.checked),
              }), t('wrap')),
              content && h('button', { onClick: copyJson }, t('copy')),
              copy?.key === copyKey && h('span', { role: 'status', className: 'hmr-muted' }, t(copy.status))),
            comparison && h('div', { className: 'hmr-comparison' },
              h('span', { className: 'hmr-muted' }, `${t('comparedWith')} ${makeLabel(prior)} · ${position(prior)}`),
              h('span', { className: comparison.difference ? 'hmr-addition' : 'hmr-muted' },
                comparison.difference ? `${comparison.difference.count} ${t('additionCount')}` : t('noAdditions')),
              comparison.difference && h('button', {
                'aria-pressed': filtered, onClick: () => setOnlyAdditions(!onlyAdditions),
              }, t('onlyAdditions'))),
            content && face === 'output' && active.kind !== 'chat' &&
              h('div', { className: 'hmr-message' }, t('partialOutput')),
            face === 'billing' ? h(BillingView, { call: active, pricing, t })
            : content ? h(format === 'raw' ? 'pre' : 'div', {
              key: `${copyKey}:${filtered}`, className: format === 'raw' ? 'hmr-code' : 'hmr-code hmr-tree',
              'data-wrap': wrap, tabIndex: 0, 'aria-label': t(face),
            }, raw ?? h(JsonNode, {
              value: content, root: true, t, difference: comparison?.difference, onlyAdditions: filtered,
            })) : h('div', { className: 'hmr-message' }, face === 'input'
              ? t(!completeHistory ? 'partial' : active.preparing ? 'load' : 'missingInput')
              : t(active.status === 'running' ? 'pendingOutput' : 'missingOutput')))));
    }

    return {
      inject: ['slots', 'sessions', 'remote', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(id, labels));
        const t = ctx.locale.bind(id);
        ctx.slots.inject('conversation.view', () => ctx.slots.register({
          name: 'conversation.view', id, order: 11, locale: id, label: () => t('title'),
          inject(sessionId) {
            const binding = ctx.sessions.binding(sessionId);
            return {
              eventSource: binding.eventSource,
              read: (beforeSeq, signal) => readPrefix(ctx.remote, binding.session.sessionAddress(), beforeSeq, signal),
              t,
            };
          },
        }, (props) => h(RequestView, { ...props, key: props.sessionId })));
      },
    };
  },
});
