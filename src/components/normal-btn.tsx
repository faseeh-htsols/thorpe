import Link from "next/link";
import React from "react";

const NormalBtn = ({ href }: { href: string }) => {
  return <Link href={href}></Link>;
};

export default NormalBtn;
