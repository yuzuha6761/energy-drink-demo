"use client";

import { useTranslation } from "react-i18next";
import { useExampleStore } from "@/stores/exampleStore";
import { Scene3D } from "@/components/Scene3D";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export default function Home() {
  const { t } = useTranslation();
  const { count, increment, decrement, reset } = useExampleStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8 dark:from-gray-900 dark:to-gray-800">
      <main className="mx-auto max-w-6xl space-y-8">
        <header className="flex items-center justify-between rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {t("welcome")} - Energy Drink Demo
          </h1>
          <LanguageSwitcher />
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <section className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
              Zustand Store Demo
            </h2>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-6xl font-bold text-blue-600">{count}</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  Current Count
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={decrement}
                  className="flex-1 rounded bg-red-500 px-4 py-2 font-semibold text-white hover:bg-red-600"
                >
                  -1
                </button>
                <button
                  onClick={reset}
                  className="flex-1 rounded bg-gray-500 px-4 py-2 font-semibold text-white hover:bg-gray-600"
                >
                  Reset
                </button>
                <button
                  onClick={increment}
                  className="flex-1 rounded bg-green-500 px-4 py-2 font-semibold text-white hover:bg-green-600"
                >
                  +1
                </button>
              </div>
            </div>
          </section>

          <section className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
              i18n Demo
            </h2>
            <div className="space-y-3">
              <div className="rounded border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-lg">
                  <span className="font-semibold">Key: </span>
                  <code className="rounded bg-gray-100 px-2 py-1 dark:bg-gray-700">
                    welcome
                  </code>
                </p>
                <p className="mt-2 text-xl text-blue-600">{t("welcome")}</p>
              </div>
              <div className="rounded border border-gray-200 p-4 dark:border-gray-700">
                <p className="text-lg">
                  <span className="font-semibold">Key: </span>
                  <code className="rounded bg-gray-100 px-2 py-1 dark:bg-gray-700">
                    hello
                  </code>
                </p>
                <p className="mt-2 text-xl text-blue-600">{t("hello")}</p>
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-lg bg-white p-6 shadow-md dark:bg-gray-800">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
            React Three Fiber + Drei Demo
          </h2>
          <Scene3D />
          <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
            Use mouse to rotate and zoom the 3D scene
          </p>
        </section>

        <section className="rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white shadow-md">
          <h2 className="mb-4 text-2xl font-semibold">CDN Loading Strategy</h2>
          <div className="space-y-2 text-sm">
            <p>
              ✅ <strong>Production Mode:</strong> Dependencies loaded from CDN
              (esm.sh)
            </p>
            <p>
              ✅ <strong>Dynamic Version Detection:</strong> React version
              automatically matched with compatible R3F version
            </p>
            <p>
              ✅ <strong>Optimized Bundle:</strong> External dependencies reduce
              bundle size
            </p>
            <p>
              ✅ <strong>Current Setup:</strong> React 19.2.3 → R3F 9.5.0 →
              Three.js 0.171.0
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
