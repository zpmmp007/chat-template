"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";

export default function Home() {
  const templateRef = useRef<HTMLDivElement>(null);

  const [phoneTime, setPhoneTime] = useState("9:41");
  const [amount, setAmount] = useState("5.00");
  const [currency, setCurrency] = useState("USD");
  const [name, setName] = useState("Sara Jonas");
  const [note, setNote] = useState("Requesting money");

  const [batteryLevel, setBatteryLevel] = useState(100);
  const [mobileSignal, setMobileSignal] = useState(4);
  const [wifiSignal, setWifiSignal] = useState(3);
  const [showWifi, setShowWifi] = useState(true);

  async function downloadImage() {
    if (!templateRef.current) {
      return;
    }

    try {
      const image = await toPng(templateRef.current, {
        pixelRatio: 4,
        cacheBust: true,
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = "payment-request-template.png";
      link.href = image;
      link.click();
    } catch (error) {
      console.error("导出失败：", error);
      alert("导出失败，请重新尝试。");
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-5 py-8 text-slate-900">
      <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[380px_1fr]">
        {/* 左侧编辑面板 */}
        <section className="rounded-2xl bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold">付款请求模板</h1>

          <p className="mt-2 text-sm text-slate-500">
            修改左侧字段，右侧界面会实时变化。
          </p>

          <div className="mt-6 space-y-4">
            <EditorInput
              label="顶部时间"
              value={phoneTime}
              onChange={setPhoneTime}
            />

            <EditorInput
              label="金额"
              value={amount}
              onChange={setAmount}
            />

            <EditorInput
              label="币种"
              value={currency}
              onChange={setCurrency}
            />

            <EditorInput
              label="姓名"
              value={name}
              onChange={setName}
            />

            <EditorInput
              label="备注"
              value={note}
              onChange={setNote}
            />

            <hr className="border-slate-200" />

            <h2 className="font-semibold">手机状态栏</h2>

            <RangeEditor
              label="电量"
              value={batteryLevel}
              min={0}
              max={100}
              suffix="%"
              onChange={setBatteryLevel}
            />

            <RangeEditor
              label="手机信号"
              value={mobileSignal}
              min={0}
              max={4}
              suffix=" 格"
              onChange={setMobileSignal}
            />

            <label className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
              <span className="text-sm font-medium">显示 WiFi</span>

              <input
                type="checkbox"
                checked={showWifi}
                onChange={(event) => setShowWifi(event.target.checked)}
                className="h-5 w-5 accent-blue-600"
              />
            </label>

            {showWifi && (
              <RangeEditor
                label="WiFi 信号"
                value={wifiSignal}
                min={0}
                max={3}
                suffix=" 格"
                onChange={setWifiSignal}
              />
            )}

            <button
              type="button"
              onClick={downloadImage}
              className="w-full rounded-xl bg-black px-4 py-3 font-semibold text-white hover:bg-slate-800"
            >
              下载 PNG
            </button>
          </div>
        </section>

        {/* 右侧预览 */}
        <section className="flex justify-center">
          <div
            ref={templateRef}
            className="relative h-[660px] w-[303px] overflow-hidden bg-white text-black shadow-2xl"
            style={{
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
            }}
          >
            {/* 顶部状态栏 */}
            <div className="absolute left-0 top-0 h-[44px] w-full">
              <div className="absolute left-[37px] top-[14px] text-[13px] font-semibold leading-none">
                {phoneTime}
              </div>

              <div className="absolute right-[20px] top-[12px] flex h-[14px] items-center gap-[5px]">
                <SignalIcon level={mobileSignal} />

                {showWifi && <WifiIcon level={wifiSignal} />}

                <BatteryIcon level={batteryLevel} />
              </div>
            </div>

            {/* 中间主要内容 */}
            <div className="absolute left-[38px] top-[208px] w-[228px]">
              <div className="text-[21px] font-normal leading-[27px] tracking-[-0.45px]">
                You requested $ {amount}
                <br />
                {currency} from {name}
              </div>

              <div className="mt-[15px] truncate text-center text-[14px] leading-[18px]">
                &quot;{note}&quot;
              </div>

              <p className="mx-auto mt-[16px] w-[274px] -translate-x-[23px] text-center text-[11px] leading-[14px]">
                We&apos;ll let {getFirstName(name)} know right away that you
                requested
                <br />
                money. You can see the details in your Activity in case
                <br />
                you need them later.
              </p>
            </div>

            {/* 底部操作区域 */}
            <div className="absolute bottom-[36px] left-0 w-full">
              <button
                type="button"
                className="mx-auto flex h-[39px] w-[141px] items-center justify-center rounded-full bg-[#103b97] text-[14px] font-bold text-white"
              >
                Done
              </button>

              

              <div className="-mt-[1px] text-center text-[14px] font-semibold text-[#001d75]">
                New Request
              </div>
            </div>

            {/* iPhone 底部横条 */}
            <div className="absolute bottom-[7px] left-1/2 h-[4px] w-[108px] -translate-x-1/2 rounded-full bg-black" />
          </div>
        </section>
      </div>
    </main>
  );
}

function getFirstName(name: string) {
  const cleanName = name.trim();

  if (!cleanName) {
    return "them";
  }

  return cleanName.split(/\s+/)[0];
}

type EditorInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function EditorInput({
  label,
  value,
  onChange,
}: EditorInputProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>

      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
      />
    </label>
  );
}

type RangeEditorProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix: string;
  onChange: (value: number) => void;
};

function RangeEditor({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}: RangeEditorProps) {
  return (
    <label className="block rounded-xl border border-slate-200 px-4 py-3">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>

        <span className="text-sm font-semibold text-blue-600">
          {value}
          {suffix}
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-blue-600"
      />
    </label>
  );
}

type SignalIconProps = {
  level: number;
};

function SignalIcon({ level }: SignalIconProps) {
  const barHeights = [3, 5, 8, 11];

  return (
    <div
      className="flex h-[11px] items-end gap-[1.5px]"
      aria-label={`手机信号 ${level} 格`}
    >
      {barHeights.map((height, index) => {
        const active = index < level;

        return (
          <span
            key={height}
            className={`w-[2px] rounded-sm ${
              active ? "bg-black" : "bg-black/20"
            }`}
            style={{
              height,
            }}
          />
        );
      })}
    </div>
  );
}

type WifiIconProps = {
  level: number;
};

function WifiIcon({ level }: WifiIconProps) {
  return (
    <svg
      width="15"
      height="12"
      viewBox="0 0 15 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={`WiFi 信号 ${level} 格`}
    >
      <path
        d="M1.2 3.7C4.8 0.5 10.2 0.5 13.8 3.7"
        stroke={level >= 3 ? "black" : "rgba(0,0,0,0.2)"}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M3.5 6.2C5.8 4.2 9.2 4.2 11.5 6.2"
        stroke={level >= 2 ? "black" : "rgba(0,0,0,0.2)"}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M5.8 8.5C6.8 7.7 8.2 7.7 9.2 8.5"
        stroke={level >= 1 ? "black" : "rgba(0,0,0,0.2)"}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <circle
        cx="7.5"
        cy="10.4"
        r="1"
        fill={level >= 1 ? "black" : "rgba(0,0,0,0.2)"}
      />
    </svg>
  );
}

type BatteryIconProps = {
  level: number;
};

function BatteryIcon({ level }: BatteryIconProps) {
  const safeLevel = Math.max(0, Math.min(100, level));
  const fillWidth = Math.max(0, (safeLevel / 100) * 15);
  const fillColor = safeLevel <= 20 ? "#ef4444" : "#000000";

  return (
    <div
      className="flex items-center gap-[2px]"
      aria-label={`电量 ${safeLevel}%`}
    >
      <span className="text-[9px] font-semibold leading-none">
        {safeLevel}
      </span>

      <div className="flex items-center">
        <div className="relative h-[9px] w-[19px] rounded-[2.5px] border border-black/70">
          <div
            className="absolute left-[1px] top-[1px] h-[5px] rounded-[1px]"
            style={{
              width: `${fillWidth}px`,
              backgroundColor: fillColor,
            }}
          />
        </div>

        <div className="ml-[1px] h-[4px] w-[1.5px] rounded-r bg-black/70" />
      </div>
    </div>
  );
}