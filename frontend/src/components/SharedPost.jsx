import React, { useLayoutEffect, useRef, useState } from 'react';
import PostMedia from './PostMedia';
import { avatarOf, timeAgo } from '../utils/people';

const Globe = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
  </svg>
);

/* The original post inside a share: photos on top, then who posted it, then the text
   (clamped to 2 lines with an inline "See more", like Facebook). */
export default function SharedPost({ post }) {
  const [open, setOpen] = useState(false);
  const [clipped, setClipped] = useState(false);
  const bodyRef = useRef(null);
  const body = post.body || '';

  useLayoutEffect(() => {
    const measure = () => {
      const el = bodyRef.current;
      if (!el || open) return;
      setClipped(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [body, open]);

  return (
    <div className="shared-card">
      <PostMedia post={post} />
      <div className="shared-meta">
        <img src={avatarOf(post.user, 80)} alt="" />
        <div>
          <b>{post.user.name}</b>
          <small>{timeAgo(post.created_at)} &middot; <Globe /></small>
        </div>
      </div>
      {body && (
        <p ref={bodyRef} className={`shared-body${open ? '' : ' clamp'}`}>
          {body}
          {clipped && !open && (
            <button type="button" className="shared-more" onClick={() => setOpen(true)}>See more</button>
          )}
        </p>
      )}
    </div>
  );
}