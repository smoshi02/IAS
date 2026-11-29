import React, { useState } from 'react';
import ReactionIcon from './ReactionIcons';

export const COMMENT_REACTIONS = [
  { key: 'like',  label: 'Like',  color: '#1877f2' },
  { key: 'love',  label: 'Love',  color: '#f33e58' },
  { key: 'care',  label: 'Care',  color: '#f7b125' },
  { key: 'haha',  label: 'Haha',  color: '#f7b125' },
  { key: 'wow',   label: 'Wow',   color: '#f7b125' },
  { key: 'sad',   label: 'Sad',   color: '#f7b125' },
  { key: 'angry', label: 'Angry', color: '#e9710f' },
];
const reactionOf = (k) => COMMENT_REACTIONS.find((r) => r.key === k);

/* "Like" text under a comment: hover for the reaction bar, click to like / un-react */
const ThumbIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.6" y="10.6" width="4.9" height="10.8" rx="1.3" />
    <path d="M7.5 11.4L11.2 3.8a1.8 1.8 0 0 1 3.3 1L13.9 9.5h5.7a1.9 1.9 0 0 1 1.8 2.5l-1.8 7.3a1.9 1.9 0 0 1-1.8 1.4H7.5" />
  </svg>
);

export function CommentReactButton({ comment, onReact, icon = false }) {
  const mine = reactionOf(comment.my_reaction);
  const [pop, setPop] = useState(false);
  const choose = (type) => { setPop(true); onReact(comment.id, type); };
  return (
    <span className="react-wrap comment-react">
      <div className="react-picker">
        {COMMENT_REACTIONS.map((r) => (
          <button type="button" key={r.key} title={r.label} onClick={() => choose(r.key)}>
            <ReactionIcon type={r.key} size={34} />
          </button>
        ))}
      </div>
      <span
        className={`comment-act${pop ? ' rx-selected' : ''}`}
        style={mine ? { color: mine.color } : undefined}
        onClick={() => choose(comment.my_reaction || 'like')}
      >
        {icon
          ? (mine ? <ReactionIcon key={mine.key} type={mine.key} size={20} /> : <ThumbIcon />)
          : (mine ? mine.label : 'Like')}
      </span>
    </span>
  );
}

/* little pill on the bubble's corner: top reaction icons + count */
export function CommentReactionBadge({ comment }) {
  const kinds = Object.keys(comment.reactions || {});
  if (!comment.likes_count || kinds.length === 0) return null;
  return (
    <span className="comment-badge">
      {kinds.slice(0, 3).map((k) => <ReactionIcon key={k} type={k} size={16} />)}
      {comment.likes_count > 1 && <em>{comment.likes_count}</em>}
    </span>
  );
}