"use client";
import React, { useEffect, useState } from "react";

export default function useDebaunce<T>(value: T, delay = 500): T {
  const [debaunce, setDebaunce] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebaunce(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);
  return debaunce;
}
