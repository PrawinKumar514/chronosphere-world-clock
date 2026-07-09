import React, { memo, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const AnalogClock = memo(({ timezone, size = 'md' }) => {
    const canvasRef = useRef(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    const sizeMap = {
        sm: 80,
        md: 120,
        lg: 160,
        xl: 240,
    };

    const clockSize = sizeMap[size] || 120;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.parentElement?.getBoundingClientRect();
        const parentWidth = rect?.width || clockSize;

        const size = Math.min(parentWidth, clockSize);
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size}px`;
        ctx.scale(dpr, dpr);

        setDimensions({ width: size, height: size });

        let animationFrame;

        const drawClock = () => {
            const now = new Date();
            const localNow = timezone
                ? new Date(
                      now.toLocaleString('en-US', { timeZone: timezone })
                  )
                : now;

            const hours = localNow.getHours() % 12 || 12;
            const minutes = localNow.getMinutes();
            const seconds = localNow.getSeconds();
            const millis = localNow.getMilliseconds();

            const secFraction = seconds + millis / 1000;
            const minFraction = minutes + secFraction / 60;

            const centerX = size / 2;
            const centerY = size / 2;
            const radius = size / 2 - 4;

            ctx.clearRect(0, 0, size, size);

            // Outer ring with glow
            const gradient = ctx.createRadialGradient(
                centerX,
                centerY,
                0,
                centerX,
                centerY,
                radius
            );
            gradient.addColorStop(0, 'rgba(0, 255, 136, 0.04)');
            gradient.addColorStop(0.85, 'rgba(0, 255, 136, 0.08)');
            gradient.addColorStop(1, 'rgba(0, 255, 136, 0.02)');

            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Ring
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(0, 255, 136, 0.2)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Tick marks
            for (let i = 0; i < 60; i++) {
                const angle = (i / 60) * Math.PI * 2 - Math.PI / 2;
                const isHour = i % 5 === 0;
                const len = isHour ? radius * 0.12 : radius * 0.06;
                const outer = radius * (isHour ? 0.86 : 0.9);
                const inner = outer - len;

                ctx.beginPath();
                ctx.moveTo(
                    centerX + Math.cos(angle) * inner,
                    centerY + Math.sin(angle) * inner
                );
                ctx.lineTo(
                    centerX + Math.cos(angle) * outer,
                    centerY + Math.sin(angle) * outer
                );
                ctx.strokeStyle = isHour
                    ? 'rgba(0, 255, 136, 0.6)'
                    : 'rgba(0, 255, 136, 0.25)';
                ctx.lineWidth = isHour ? 2 : 1;
                ctx.stroke();
            }

            // Hour numbers
            ctx.fillStyle = 'rgba(0, 255, 136, 0.5)';
            ctx.font = `${radius * 0.1}px "Inter", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let i = 1; i <= 12; i++) {
                const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
                const numRadius = radius * 0.74;
                const x = centerX + Math.cos(angle) * numRadius;
                const y = centerY + Math.sin(angle) * numRadius;
                ctx.fillText(String(i), x, y);
            }

            // Hour hand
            const hourAngle = ((hours % 12) / 12) * Math.PI * 2 +
                (minFraction / 60) * (Math.PI * 2 / 12) -
                Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(
                centerX + Math.cos(hourAngle) * radius * 0.5,
                centerY + Math.sin(hourAngle) * radius * 0.5
            );
            ctx.strokeStyle = '#00ff88';
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.shadowColor = 'rgba(0, 255, 136, 0.3)';
            ctx.shadowBlur = 8;
            ctx.stroke();
            ctx.shadowBlur = 0;

            // Minute hand
            const minAngle = (minFraction / 60) * Math.PI * 2 - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(
                centerX + Math.cos(minAngle) * radius * 0.68,
                centerY + Math.sin(minAngle) * radius * 0.68
            );
            ctx.strokeStyle = 'rgba(0, 255, 136, 0.7)';
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.shadowColor = 'rgba(0, 255, 136, 0.15)';
            ctx.shadowBlur = 4;
            ctx.stroke();
            ctx.shadowBlur = 0;

            // Second hand
            const secAngle = (secFraction / 60) * Math.PI * 2 - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(
                centerX + Math.cos(secAngle) * radius * 0.72,
                centerY + Math.sin(secAngle) * radius * 0.72
            );
            ctx.strokeStyle = 'rgba(0, 255, 136, 0.3)';
            ctx.lineWidth = 1.5;
            ctx.lineCap = 'round';
            ctx.stroke();

            // Center dot
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius * 0.045, 0, Math.PI * 2);
            ctx.fillStyle = '#00ff88';
            ctx.shadowColor = 'rgba(0, 255, 136, 0.4)';
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;

            // Inner dot
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius * 0.02, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
            ctx.fill();

            animationFrame = requestAnimationFrame(drawClock);
        };

        drawClock();

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [timezone, clockSize, size]);

    return (
        <div className="flex items-center justify-center py-2">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative"
            >
                <canvas
                    ref={canvasRef}
                    className="rounded-full"
                    style={{
                        width: dimensions.width || clockSize,
                        height: dimensions.height || clockSize,
                    }}
                />
            </motion.div>
        </div>
    );
});

AnalogClock.displayName = 'AnalogClock';

export default AnalogClock;