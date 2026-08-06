"use client";
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Only run on devices with a precise pointer and no reduced-motion preference.
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(finePointer && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    let frameId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX - 5 + "px";
      cursor.style.top = mouseY - 5 + "px";
    };

    const animate = () => {
      followerX += (mouseX - followerX - 18) * 0.12;
      followerY += (mouseY - followerY - 18) * 0.12;
      follower.style.left = followerX + "px";
      follower.style.top = followerY + "px";
      frameId = requestAnimationFrame(animate);
    };

    const onMouseEnterLink = () => {
      cursor.style.transform = "scale(2.5)";
      follower.style.transform = "scale(1.5)";
      follower.style.borderColor = "#FF6B35";
    };
    const onMouseLeaveLink = () => {
      cursor.style.transform = "scale(1)";
      follower.style.transform = "scale(1)";
      follower.style.borderColor = "#FF6B3566";
    };

    window.addEventListener("mousemove", onMouseMove);
    frameId = requestAnimationFrame(animate);

    const links = Array.from(
      document.querySelectorAll("a, button, [data-hover]")
    );
    links.forEach((l) => {
      l.addEventListener("mouseenter", onMouseEnterLink);
      l.addEventListener("mouseleave", onMouseLeaveLink);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
      links.forEach((l) => {
        l.removeEventListener("mouseenter", onMouseEnterLink);
        l.removeEventListener("mouseleave", onMouseLeaveLink);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  );
}
