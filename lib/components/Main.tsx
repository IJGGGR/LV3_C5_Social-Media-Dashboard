"use client";

import DATA from "@/lib/data.json";
import { Fragment, useEffect, useState } from "react";
import { ApiResponse } from "@/lib/interfaces";
import { Inter } from "next/font/google";
import { twMerge } from "flowbite-react/helpers/tailwind-merge";
import { DarkThemeToggle } from "flowbite-react";
import Trend from "@/lib/components/Trend";
import { get } from "@/lib/common";

const inter = Inter({ subsets: [ "latin" ] }); // 400, 700

export default function Main() {
  const [ OBJ, setOBJ ] = useState<ApiResponse>(DATA);

  let num = OBJ.accounts.map(v => v.data).reduce((prev, curr) => (prev + curr), 0);

  useEffect(() => {
    (async () => {
      console.log("obj get");

      const res = await get<ApiResponse>("dashboard");
      if (res == null) return;
      setOBJ(res);

      console.log("obj set");
    })();
  }, [])

  function cbStripe(str: string) {
    switch (str.toLowerCase()) {
      case "facebook":  return "var(--zs-base-fb)";
      case "instagram": return "var(--zs-base-ig)";
      case "twitter":   return "var(--zs-base-tw)";
      case "youtube":   return "var(--zs-base-yt)";
      default: break;
    }
  }

  function cbImage(str: string) {
    switch (str.toLowerCase()) {
      case "facebook":  return "/images/icon-facebook.svg";
      case "instagram": return "/images/icon-instagram.svg";
      case "twitter":   return "/images/icon-twitter.svg";
      case "youtube":   return "/images/icon-youtube.svg";
      default: break;
    }
  }

  function cbNumber(num: number) {
    if (num > 9999) { return `${Math.floor(num / 1000)}k`; }
    return `${num}`;
  }

  return (
    <>
      <div className={twMerge(
        `${inter.className} p-4 sm:p-8 lg:px-16 xl:px-48 text-sm`,
        "text-zs-lite-fg-max dark:text-zs-dark-fg-max",
      )}>

        <div className="mb-8 flex flex-col sm:flex-row sm:items-center">

          <div className="flex flex-col flex-auto">
            <p className="font-bold text-2xl">
              Social Media Dashboard
            </p>
            <p className="font-bold text-xs text-zs-lite-fg-min dark:text-zs-dark-fg-min">
              Total Followers: {num.toLocaleString("en-US")}
            </p>
          </div>

          <hr className="my-4 sm:hidden text-zs-lite-fg-min dark:text-zs-dark-fg-min"/>

          <div className="flex sm:gap-2 items-center">
            <p className={twMerge(
              "font-bold text-xs flex-auto",
              "text-zs-lite-fg-toggle-txt-basic dark:text-zs-dark-fg-toggle-txt-basic dark:hover:text-zs-dark-fg-toggle-txt-hover"
            )}>
              Dark Mode
            </p>
            <DarkThemeToggle />
          </div>

        </div>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {OBJ.accounts.map((val, idx) => (
            <Fragment key={idx}>
              <div className={twMerge(
                "flex flex-col items-center rounded-sm",
                "bg-zs-lite-bg-card-basic dark:bg-zs-dark-bg-card-basic",
                "hover:bg-zs-lite-bg-card-hover dark:hover:bg-zs-dark-bg-card-hover",
              )}>

                <div className="w-full h-1 rounded-t-sm" style={{ background: cbStripe(val.platform) }}></div>

                <div className="flex items-center gap-2 my-6">
                  <img src={cbImage(val.platform)} alt="icon" />
                  <p className="font-bold text-xs text-zs-lite-fg-min dark:text-zs-dark-fg-min">
                    {val.username}
                  </p>
                </div>

                <p className="mb-1 font-bold text-5xl">
                  {cbNumber(val.data)}
                </p>

                <p className="mb-4 text-xs text-zs-lite-fg-min dark:text-zs-dark-fg-min">
                  {val.stat.toUpperCase().split("").join(" ")}
                </p>

                <div className="mb-6">
                  <Trend diff={val.diff_cnt} text={" Today"} />
                </div>

              </div>
            </Fragment>
          ))}
        </div>

        <p className="mt-8 mb-4 font-bold text-xl text-zs-lite-fg-min dark:text-zs-dark-fg-max">
          Overview - Today
        </p>

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {OBJ.overview_today.map((val, idx) => (
            <Fragment key={idx}>
              <div className={twMerge(
                "p-6 rounded-sm",
                "bg-zs-lite-bg-card-basic dark:bg-zs-dark-bg-card-basic",
                "hover:bg-zs-lite-bg-card-hover dark:hover:bg-zs-dark-bg-card-hover",
              )}>

                <div className="flex items-center mb-4">
                  <p className="flex-auto font-bold text-xs text-zs-lite-fg-min dark:text-zs-dark-fg-min">
                    {val.stat}
                  </p>
                  <img src={cbImage(val.platform)} alt="icon" />
                </div>

                <div className="flex items-baseline-last">
                  <p className="flex-auto font-bold text-3xl">
                    {cbNumber(val.data)}
                  </p>
                  <Trend diff={val.diff_pct} text={"%"} />
                </div>

              </div>
            </Fragment>
          ))}
        </div>

      </div>
    </>
  );
}
