import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import Layout from '../components/Layout';
import { formatDateTime } from '../lib/utils';
import type { Feedback } from '../types';

const Feedback = () => {
  const [showForm, setShowForm] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['feedback'],
    queryFn: async () => {
      const res = await axios.get<{ data: Feedback[] }>('/feedback', {
        params: { limit: 100 },
      });
      return res.data.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await axios.post('/feedback', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feedback'] });
      setShowForm(false);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    createMutation.mutate({
      customerId: formData.get('customerId'),
      rating: parseInt(formData.get('rating') as string),
      reviewText: formData.get('reviewText'),
      feedbackType: formData.get('feedbackType'),
      channel: formData.get('channel'),
    });
  };

  const getSentimentBadge = (label?: string) => {
    if (!label) return 'bg-gray-500/20 text-gray-400';
    const colors: Record<string, string> = {
      Positive: 'bg-green-500/20 text-green-400',
      Neutral: 'bg-gray-500/20 text-gray-400',
      Negative: 'bg-red-500/20 text-red-400',
    };
    return colors[label] || 'bg-gray-500/20 text-gray-400';
  };

  const renderStars = (rating: number) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Customer Feedback</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-500/25"
          >
            {showForm ? 'Cancel' : '+ Add Feedback'}
          </button>
        </div>

        {showForm && (
          <div className="bg-[#0f172a] border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Submit Feedback</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Customer ID</label>
                <input type="text" name="customerId" required className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Rating (1-5 stars)</label>
                <select name="rating" required className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg text-white focus:border-blue-500">
                  <option value="5">⭐⭐⭐⭐⭐ (5 stars)</option>
                  <option value="4">⭐⭐⭐⭐ (4 stars)</option>
                  <option value="3">⭐⭐⭐ (3 stars)</option>
                  <option value="2">⭐⭐ (2 stars)</option>
                  <option value="1">⭐ (1 star)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Review Text</label>
                <textarea name="reviewText" rows={4} className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-blue-500" placeholder="Share your experience..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Feedback Type</label>
                  <select name="feedbackType" className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg text-white focus:border-blue-500">
                    <option>Product</option>
                    <option>Service</option>
                    <option>Staff</option>
                    <option>General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Channel</label>
                  <select name="channel" className="w-full px-4 py-3 bg-[#1e293b] border border-gray-700 rounded-lg text-white focus:border-blue-500">
                    <option>In-Store</option>
                    <option>Email</option>
                    <option>SMS</option>
                    <option>Website</option>
                  </select>
                </div>
              </div>
              <button type="submit" disabled={createMutation.isPending} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:from-blue-500 hover:to-blue-400 disabled:opacity-50">
                {createMutation.isPending ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </form>
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-12 text-gray-400">Loading feedback...</div>
        ) : (
          <div className="grid gap-4">
            {data?.map((feedback) => (
              <div key={feedback.id} className="bg-[#0f172a] border border-gray-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{renderStars(feedback.rating)}</span>
                      {feedback.sentimentLabel && (
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getSentimentBadge(feedback.sentimentLabel)}`}>
                          {feedback.sentimentLabel} {feedback.sentimentScore && `(${feedback.sentimentScore.toFixed(2)})`}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                      by {feedback.customer?.firstName} {feedback.customer?.lastName} • {formatDateTime(feedback.createdAt)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded">{feedback.feedbackType}</span>
                    <span className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded">{feedback.channel}</span>
                  </div>
                </div>
                {feedback.reviewText && (
                  <p className="text-gray-300 mb-3">{feedback.reviewText}</p>
                )}
                {feedback.keyPhrases && feedback.keyPhrases.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {feedback.keyPhrases.map((phrase, idx) => (
                      <span key={idx} className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded-full">
                        {phrase}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Feedback;
