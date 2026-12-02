import React from "react";
import Link from "next/link";
import SiteFrame from "@/components/SiteFrame";

export default function NotFound() {
  return (
    <SiteFrame locale="zh" activePage="about">
      <div className="space-y-4">
        <p className="font-mono text-xs tracking-widest text-[#23475F]">404</p>
        <h1 className="font-editorial text-3xl font-normal text-[#0B1E2D]">
          页面不存在 · Page Not Found
        </h1>
        <p className="text-sm text-[#1E3F56]">
          你访问的链接似乎已经漂远了。
        </p>
        <div className="pt-2">
          <Link
            href="/zh"
            className="font-mono text-xs text-[#0B1E2D] underline decoration-[#0D2130]/45 underline-offset-4 transition-opacity hover:opacity-75"
          >
            返回首页 / Back Home →
          </Link>
        </div>
      </div>
    </SiteFrame>
  );
}
