
import React, { useRef } from 'react';
import TestimonialCard from './TestimonialCard';
import { testimonialsData } from '../../data/testtimonial';
import './TestimonialSection.css';

export default function TestimonialSection() {
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;

    const container = containerRef.current;

    isDragging.current = true;
    startX.current = e.clientX;
    scrollStart.current = container.scrollLeft;

    container.classList.add('dragging');
    container.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;

    const distance = e.clientX - startX.current;

    containerRef.current.scrollLeft =
      scrollStart.current - distance;
  };

  const handlePointerUp = (e) => {
    isDragging.current = false;

    const container = containerRef.current;
    container.classList.remove('dragging');

    if (container.hasPointerCapture(e.pointerId)) {
      container.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e) => {
    const container = containerRef.current;

    if (e.deltaY !== 0) {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    }
  };

  return (
    <div
      className="testimonial-container"
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
    >
      {testimonialsData.map((data) => (
        <TestimonialCard
          key={data.id}
          quote={data.quote}
          name={data.name}
          role={data.role}
          image={data.image}
        />
      ))}
    </div>
  );
}
