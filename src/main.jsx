import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ChevronDown, Copy, MessageSquareText, Sparkles, Stars } from 'lucide-react';
import './styles.css';

const people = ['领导', '同事', '客户', 'HR', '下属'];
const scenes = ['拒绝请求', '汇报进度', '解释问题', '争取资源', '道歉', '回怼'];
const styles = ['老实人', '没头脑', '阴阳师', '好学生'];

const styleTone = {
  老实人: '真诚、稳妥、把话说圆',
  没头脑: '轻松、可爱、先卸力再表达',
  阴阳师: '表面体面、暗含锋芒',
  好学生: '结构清楚、积极配合、有边界',
};

const personPrefix = {
  领导: '我理解这件事的重要性，也会优先保证整体目标不受影响。',
  同事: '我明白你现在也有压力，我们先把事情拆清楚。',
  客户: '感谢你把诉求说得这么明确，我这边会认真评估可行路径。',
  HR: '我理解规则和流程的要求，也希望能在透明的基础上沟通。',
  下属: '这件事我们一起看，我会帮你把方向和优先级厘清。',
};

const sceneCore = {
  拒绝请求: '目前我直接承接会影响已有优先级，建议我们确认目标、时限和可替代方案后再推进。',
  汇报进度: '目前核心部分已经推进到可验证阶段，剩余风险集中在协同和确认节奏上。',
  解释问题: '问题并不是单点失误，更像是信息、资源和预期之间出现了偏差。',
  争取资源: '如果希望结果更稳定，需要补齐关键支持，否则交付质量和时间都会承压。',
  道歉: '这次体验没有达到预期，我会先承担沟通上的不足，并尽快给出修正动作。',
  回怼: '我愿意讨论事实和方案，但不太适合在情绪化判断里继续消耗。',
};

const styleEnding = {
  老实人: '我会尽量配合，也希望我们把边界和标准提前对齐。',
  没头脑: '不然我怕我一边努力一边跑偏，最后大家都很累。',
  阴阳师: '这样也方便后续复盘时，大家都能看到决策依据。',
  好学生: '我建议按优先级、负责人、时间点三项同步确认。',
};

const adviceMap = {
  1: '适合日常轻量沟通，语气很安全，几乎不带压迫感。',
  2: '适合需要保留关系的场合，表达边界但不刺激对方。',
  3: '适合正式沟通，态度清楚，建议配合具体事实使用。',
  4: '适合对方持续越界时使用，建议用文字留痕。',
  5: '适合最后一次明确表态，发送前建议删掉情绪词。',
};

const examples = ['这不是我的锅', '我不想加班', '这个需求很离谱'];

function buildResult({ person, scene, rawThought, tone, power }) {
  const thought = rawThought.trim() || examples[Math.floor(Math.random() * examples.length)];
  const pressure = Number(power);
  const sharpener = pressure >= 4
    ? '同时，为了避免后续反复，我建议这次把责任边界和验收标准一次说清楚。'
    : pressure >= 3
      ? '我会同步当前判断，也希望相关信息可以一次对齐。'
      : '我这边会先按现有信息给出一个稳妥建议。';

  const line = `${personPrefix[person]}${sceneCore[scene]}${sharpener}${styleEnding[tone]}`;
  const subtext = `真实想法「${thought}」被转换成了“事实 + 影响 + 建议”的表达。当前风格偏${styleTone[tone]}，重点是让对方听到边界，而不是只感受到情绪。`;
  const risk = Math.min(5, Math.max(1, pressure + (tone === '阴阳师' ? 1 : 0) - (tone === '老实人' ? 1 : 0)));

  return {
    line,
    subtext,
    risk,
    advice: adviceMap[String(pressure)],
  };
}

function Field({ label, htmlFor, children }) {
  return (
    <label className="block" htmlFor={htmlFor}>
      <span className="mb-2 block text-sm font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}

function SelectField({ id, value, onChange, options }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="control appearance-none pr-11"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </div>
  );
}

function StarsView({ value }) {
  return (
    <div className="flex items-center gap-1" aria-label={`风险等级 ${value} 星`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Stars
          key={index}
          className={`h-5 w-5 ${index < value ? 'fill-coral text-coral' : 'text-line'}`}
        />
      ))}
    </div>
  );
}

function App() {
  const [person, setPerson] = useState('领导');
  const [scene, setScene] = useState('拒绝请求');
  const [rawThought, setRawThought] = useState('');
  const [tone, setTone] = useState('好学生');
  const [power, setPower] = useState(3);
  const [result, setResult] = useState(() => buildResult({
    person: '领导',
    scene: '拒绝请求',
    rawThought: '我不想加班',
    tone: '好学生',
    power: 3,
  }));

  const payload = useMemo(() => ({ person, scene, rawThought, tone, power }), [person, scene, rawThought, tone, power]);

  const handleGenerate = () => {
    setResult(buildResult(payload));
  };

  const handleCopy = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(result.line);
  };

  return (
    <main className="min-h-screen bg-paper px-4 py-5 text-ink sm:px-6">
      <div className="mx-auto flex w-full max-w-md flex-col gap-5">
        <header className="flex items-center justify-between py-2">
          <div>
            <p className="text-xs font-semibold uppercase text-fern">Workplace EQ</p>
            <h1 className="mt-1 text-2xl font-semibold text-ink">高情商话术翻译器</h1>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-full bg-fern text-white shadow-soft">
            <MessageSquareText className="h-5 w-5" />
          </div>
        </header>

        <section className="rounded-lg border border-line bg-white p-4 shadow-soft">
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-3">
              <Field label="对方是谁" htmlFor="person">
                <SelectField id="person" value={person} onChange={setPerson} options={people} />
              </Field>
              <Field label="当前场景" htmlFor="scene">
                <SelectField id="scene" value={scene} onChange={setScene} options={scenes} />
              </Field>
            </div>

            <Field label="我的真实想法" htmlFor="raw-thought">
              <textarea
                id="raw-thought"
                value={rawThought}
                onChange={(event) => setRawThought(event.target.value)}
                className="control min-h-28 resize-none leading-relaxed"
                placeholder="例如：这不是我的锅 / 我不想加班 / 这个需求很离谱"
              />
            </Field>

            <div>
              <span className="mb-2 block text-sm font-medium text-muted">话术风格</span>
              <div className="grid grid-cols-4 gap-2 rounded-lg bg-stone-100 p-1">
                {styles.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTone(item)}
                    className={`h-10 rounded-md text-sm font-medium transition ${
                      tone === item
                        ? 'bg-white text-fern shadow-sm'
                        : 'text-muted hover:bg-white/60'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-muted">杀伤力等级</span>
                <span className="rounded-full bg-ink px-3 py-1 text-sm font-semibold text-white">{power}</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={power}
                onChange={(event) => setPower(event.target.value)}
                className="h-2 w-full cursor-pointer accent-fern"
              />
              <div className="mt-3 grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setPower(level)}
                    className={`h-8 rounded-md text-sm font-semibold transition ${
                      Number(power) === level
                        ? 'bg-fern text-white'
                        : 'bg-stone-100 text-muted hover:bg-stone-200'
                    }`}
                    aria-label={`杀伤力等级 ${level}`}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs text-muted">
                <span>温和</span>
                <span>锋利</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="mt-1 flex h-12 items-center justify-center gap-2 rounded-lg bg-ink text-base font-semibold text-white shadow-soft transition active:scale-[0.99]"
            >
              <Sparkles className="h-5 w-5" />
              生成高情商话术
            </button>
          </div>
        </section>

        <section className="rounded-lg border border-line bg-white p-4 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">推荐话术</h2>
            <button
              type="button"
              onClick={handleCopy}
              className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:text-ink"
              title="复制话术"
              aria-label="复制话术"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>

          <p className="rounded-lg bg-paper p-4 text-base font-medium leading-8 text-ink">
            {result.line}
          </p>

          <div className="mt-5 grid gap-4">
            <div>
              <h3 className="mb-2 text-sm font-semibold text-muted">潜台词解析</h3>
              <p className="text-sm leading-7 text-ink">{result.subtext}</p>
            </div>

            <div className="flex items-center justify-between border-y border-line py-4">
              <h3 className="text-sm font-semibold text-muted">风险等级</h3>
              <StarsView value={result.risk} />
            </div>

            <div>
              <h3 className="mb-2 text-sm font-semibold text-muted">使用建议</h3>
              <p className="text-sm leading-7 text-ink">{result.advice}</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

const container = document.getElementById('root');
const root = window.__workplaceTranslatorRoot ?? createRoot(container);
window.__workplaceTranslatorRoot = root;
root.render(<App />);
