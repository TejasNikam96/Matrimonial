import React, { useState, useEffect, useRef } from 'react';
import { X, UserPlus, Check, X as XIcon, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotificationPanel = ({ isOpen, onClose }) => {
  const [friendRequests, setFriendRequests] = useState([
    {
      id: 1,
      name: 'Priya Sharma',
      age: 26,
      location: 'Mumbai, Maharashtra',
      occupation: 'Software Engineer',
      profileImage: null,
      mutualFriends: 3,
      timestamp: '2 minutes ago',
      status: 'pending'
    },
    {
      id: 2,
      name: 'Rahul Patil',
      age: 29,
      location: 'Pune, Maharashtra',
      occupation: 'Business Analyst',
      profileImage: null,
      mutualFriends: 5,
      timestamp: '15 minutes ago',
      status: 'pending'
    },
    {
      id: 3,
      name: 'Neha Deshmukh',
      age: 24,
      location: 'Nagpur, Maharashtra',
      occupation: 'Teacher',
      profileImage: null,
      mutualFriends: 2,
      timestamp: '1 hour ago',
      status: 'pending'
    },
    {
      id: 4,
      name: 'Vikram Jadhav',
      age: 31,
      location: 'Thane, Maharashtra',
      occupation: 'Doctor',
      profileImage: null,
      mutualFriends: 7,
      timestamp: '3 hours ago',
      status: 'accepted'
    }
  ]);

  const [activeTab, setActiveTab] = useState('requests');
  const panelRef = useRef(null);

  // Close panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleAccept = (requestId) => {
    setFriendRequests(prev =>
      prev.map(req =>
        req.id === requestId
          ? { ...req, status: 'accepted' }
          : req
      )
    );
    // You can also make an API call here
    console.log(`Friend request ${requestId} accepted`);
  };

  const handleReject = (requestId) => {
    setFriendRequests(prev =>
      prev.map(req =>
        req.id === requestId
          ? { ...req, status: 'rejected' }
          : req
      )
    );
    // You can also make an API call here
    console.log(`Friend request ${requestId} rejected`);
  };

  const pendingRequests = friendRequests.filter(req => req.status === 'pending');
  const acceptedRequests = friendRequests.filter(req => req.status === 'accepted');

  const renderRequestCard = (request) => (
    <div
      key={request.id}
      className="bg-[#4a0818] rounded-lg p-4 hover:bg-[#5c0a1e] transition-colors"
    >
      <div className="flex items-start gap-3">
        {/* Profile Image Placeholder */}
        <div className="w-12 h-12 rounded-full bg-[#f0b429]/20 flex items-center justify-center flex-shrink-0">
          {request.profileImage ? (
            <img
              src={request.profileImage}
              alt={request.name}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User className="w-6 h-6 text-[#f0b429]" />
          )}
        </div>

        {/* Request Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div>
              <h4 className="text-[#f1e9e7] font-medium text-sm truncate">
                {request.name}
              </h4>
              <p className="text-xs text-[#d9c7c2]">
                {request.age} years • {request.location}
              </p>
              <p className="text-xs text-[#d9c7c2]">{request.occupation}</p>
            </div>
            <span className="text-xs text-[#d9c7c2] whitespace-nowrap ml-2">
              {request.timestamp}
            </span>
          </div>

          {request.mutualFriends > 0 && (
            <p className="text-xs text-[#f0b429] mt-1">
              {request.mutualFriends} mutual friends
            </p>
          )}

          {/* Action Buttons */}
          {request.status === 'pending' && (
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => handleAccept(request.id)}
                className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-b from-[#ffdf7e] to-[#f0b429] text-[#3a0613] text-xs font-bold rounded hover:shadow-lg transition-all"
              >
                <Check size={14} />
                Accept
              </button>
              <button
                onClick={() => handleReject(request.id)}
                className="flex items-center gap-1 px-3 py-1.5 bg-[#6b0a1e] text-[#f1e9e7] text-xs font-medium rounded hover:bg-[#8a0d26] transition-all"
              >
                <XIcon size={14} />
                Decline
              </button>
            </div>
          )}

          {request.status === 'accepted' && (
            <div className="mt-2">
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-600/20 text-green-400 text-xs rounded">
                <Check size={12} />
                Accepted
              </span>
            </div>
          )}

          {request.status === 'rejected' && (
            <div className="mt-2">
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-600/20 text-red-400 text-xs rounded">
                <XIcon size={12} />
                Declined
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#3a0613] shadow-2xl z-50 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#f0b429]/20 bg-[#2a040e]">
          <div>
            <h2 className="text-lg font-bold text-[#f0b429]">Notifications</h2>
            <p className="text-xs text-[#d9c7c2]">
              {pendingRequests.length} pending friend requests
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#f1e9e7] hover:text-[#f0b429] hover:bg-[#5c0a1e] rounded-md transition-colors"
            aria-label="Close notifications"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#f0b429]/20">
          <button
            onClick={() => setActiveTab('requests')}
            className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
              activeTab === 'requests'
                ? 'text-[#f0b429]'
                : 'text-[#d9c7c2] hover:text-[#f1e9e7]'
            }`}
          >
            Friend Requests
            {pendingRequests.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-red-600 text-white text-xs rounded-full">
                {pendingRequests.length}
              </span>
            )}
            {activeTab === 'requests' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f0b429]" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('accepted')}
            className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
              activeTab === 'accepted'
                ? 'text-[#f0b429]'
                : 'text-[#d9c7c2] hover:text-[#f1e9e7]'
            }`}
          >
            Accepted
            {acceptedRequests.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-green-600 text-white text-xs rounded-full">
                {acceptedRequests.length}
              </span>
            )}
            {activeTab === 'accepted' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f0b429]" />
            )}
          </button>
        </div>

        {/* Content */}
        <div className="h-[calc(100vh-180px)] overflow-y-auto p-4 space-y-3">
          {activeTab === 'requests' && (
            <>
              {pendingRequests.length > 0 ? (
                pendingRequests.map(renderRequestCard)
              ) : (
                <div className="text-center py-12">
                  <UserPlus className="w-12 h-12 text-[#d9c7c2]/30 mx-auto mb-3" />
                  <p className="text-[#d9c7c2]">No pending friend requests</p>
                  <p className="text-xs text-[#d9c7c2]/70 mt-1">
                    You're all caught up!
                  </p>
                </div>
              )}
            </>
          )}

          {activeTab === 'accepted' && (
            <>
              {acceptedRequests.length > 0 ? (
                acceptedRequests.map(renderRequestCard)
              ) : (
                <div className="text-center py-12">
                  <Check className="w-12 h-12 text-[#d9c7c2]/30 mx-auto mb-3" />
                  <p className="text-[#d9c7c2]">No accepted requests yet</p>
                  <p className="text-xs text-[#d9c7c2]/70 mt-1">
                    Friend requests you accept will appear here
                  </p>
                </div>
              )}
            </>
          )}

          {/* View All Link */}
          <div className="pt-2 border-t border-[#f0b429]/10">
            <Link
              to="/notifications"
              onClick={onClose}
              className="block text-center text-sm text-[#f0b429] hover:text-[#ffdf7e] transition-colors"
            >
              View All Notifications →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationPanel;