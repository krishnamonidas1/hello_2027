"use client";
import { MotionConfig as Config } from "motion/react";
export const MotionConfig = ({ children }: { children: React.ReactNode }) => <Config reducedMotion="user">{children}</Config>;
