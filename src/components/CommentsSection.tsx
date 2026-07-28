import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, CornerDownRight, Send } from 'lucide-react';
import { CommentItem } from '../types';
import { addComment, updateComment } from '../lib/firebaseData';
import { User } from 'firebase/auth';

interface CommentsSectionProps {
  comments: CommentItem[];
  currentUser: User | null;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({ comments, currentUser }) => {
  const [authorName, setAuthorName] = useState(currentUser?.email?.split('@')[0] || '');
  const [commentText, setCommentText] = useState('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setSubmitting(true);
    try {
      await addComment({
        name: authorName.trim() || 'Apoiante Anónimo',
        text: commentText.trim(),
        userId: currentUser?.uid || '',
        likes: 0,
        replies: []
      });
      setCommentText('');
    } catch (err) {
      console.error("Error adding comment:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLikeComment = async (comment: CommentItem) => {
    if (!comment.id) return;
    try {
      await updateComment(comment.id, {
        likes: (comment.likes || 0) + 1
      });
    } catch (err) {
      console.error("Error liking comment:", err);
    }
  };

  const handleSendReply = async (comment: CommentItem) => {
    if (!comment.id || !replyText.trim()) return;
    try {
      const existingReplies = comment.replies || [];
      const newReply = {
        id: Date.now().toString(),
        text: replyText.trim(),
        author: currentUser?.email?.split('@')[0] || authorName.trim() || 'Apoiante',
        likes: 0,
        createdAt: new Date().toISOString()
      };

      await updateComment(comment.id, {
        replies: [...existingReplies, newReply]
      });

      setReplyingToId(null);
      setReplyText('');
    } catch (err) {
      console.error("Error sending reply:", err);
    }
  };

  return (
    <section id="comentarios" className="bg-[#16191E] rounded-2xl p-6 shadow-sm border border-[#1F2229] space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#1F2229] pb-3">
        <h3 className="text-lg font-black text-gray-100 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-[#FFCA28]" />
          <span>Comentários & Voz da Comunidade</span>
        </h3>
        <span className="text-xs text-gray-400 font-bold">{comments.length} Mensagens</span>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmitComment} className="space-y-3 bg-[#1F2229] p-4 rounded-xl border border-[#252A33]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">
              Seu Nome ou Pseudónimo
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Ex: Manuel de Quelimane"
              className="w-full px-3 py-2 rounded-lg border border-[#252A33] bg-[#16191E] text-sm text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-[#FFCA28] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-300 mb-1">
            Seu Comentário sobre as Partidas ou Portal
          </label>
          <textarea
            required
            rows={3}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Partilhe a sua opinião sobre a jornada..."
            className="w-full px-3 py-2 rounded-lg border border-[#252A33] bg-[#16191E] text-sm text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-[#FFCA28] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="px-4 py-2 bg-[#FFCA28] hover:bg-[#ffd54f] text-[#0A0B0D] font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 shadow-[0_0_12px_rgba(255,202,40,0.25)]"
        >
          <Send className="w-3.5 h-3.5" />
          <span>{submitting ? 'A Enviar...' : 'Publicar Comentário'}</span>
        </button>
      </form>

      {/* Comments Feed */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-xs text-gray-400 italic text-center py-6">
            Ainda não há comentários. Seja o primeiro a comentar!
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="p-4 rounded-xl border border-[#252A33] bg-[#1F2229] space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-[#FFCA28]">
                  {comment.name}
                </span>
                <span className="text-[11px] text-gray-500">
                  {comment.createdAt ? new Date(comment.createdAt).toLocaleDateString('pt-PT') : ''}
                </span>
              </div>

              <p className="text-xs text-gray-200 leading-relaxed">
                {comment.text}
              </p>

              {/* Actions */}
              <div className="pt-2 flex items-center gap-3 text-xs font-semibold text-gray-400">
                <button
                  onClick={() => handleLikeComment(comment)}
                  className="flex items-center gap-1 hover:text-[#FFCA28] transition-colors"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{comment.likes || 0}</span>
                </button>

                <button
                  onClick={() => setReplyingToId(replyingToId === comment.id ? null : comment.id || null)}
                  className="flex items-center gap-1 hover:text-[#FFCA28] transition-colors"
                >
                  <CornerDownRight className="w-3.5 h-3.5" />
                  <span>Responder</span>
                </button>
              </div>

              {/* Reply Box */}
              {replyingToId === comment.id && (
                <div className="mt-2 pt-2 border-t border-[#252A33] flex gap-2">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Escreva uma resposta..."
                    className="flex-1 px-3 py-1.5 rounded-lg border border-[#252A33] bg-[#16191E] text-xs text-gray-100"
                  />
                  <button
                    onClick={() => handleSendReply(comment)}
                    className="px-3 py-1.5 bg-[#FFCA28] text-[#0A0B0D] rounded-lg text-xs font-bold hover:bg-[#ffd54f]"
                  >
                    Enviar
                  </button>
                </div>
              )}

              {/* Nested Replies */}
              {comment.replies && comment.replies.length > 0 && (
                <div className="mt-3 pl-4 border-l-2 border-[#FFCA28]/40 space-y-2">
                  {comment.replies.map((reply, rIdx) => (
                    <div key={reply.id || rIdx} className="bg-[#16191E] p-2.5 rounded-lg text-xs space-y-1 border border-[#252A33]">
                      <div className="font-bold text-[#FFCA28] text-[11px]">
                        {reply.author || 'Apoiante'}
                      </div>
                      <p className="text-gray-300">{reply.text}</p>
                    </div>
                  ))}
                </div>
              )}

            </div>
          ))
        )}
      </div>

    </section>
  );
};
