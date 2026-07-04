'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Bell, Users, UserPlus, Check, X } from 'lucide-react';
import { AppNavbar } from '@/components/layout/app-navbar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useNotifications';
import { supabase } from '@/lib/supabaseClient';

export default function NotificationsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { invites, joinRequests, loading, reload } = useNotifications(user?.id);

  useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [authLoading, user, router]);

  // Accept a team invite using the Postgres function
  async function handleAcceptInvite(inviteId: string) {
    const { error } = await supabase.rpc('accept_team_invite', {
      invite_id: inviteId,
    });
    if (error) {
      console.error('Failed to accept invite:', error.message);
    } else {
      reload();
    }
  }

  // Decline a team invite
  async function handleDeclineInvite(inviteId: string) {
    await supabase
      .from('team_invites')
      .update({ status: 'declined' })
      .eq('id', inviteId);
    reload();
  }

  // Accept a join request using the Postgres function
  async function handleAcceptJoinRequest(requestId: string) {
    const { error } = await supabase.rpc('accept_join_request', {
      request_id: requestId,
    });
    if (error) {
      console.error('Failed to accept request:', error.message);
    } else {
      reload();
    }
  }

  // Decline a join request
  async function handleDeclineJoinRequest(requestId: string) {
    await supabase
      .from('team_join_requests')
      .update({ status: 'declined' })
      .eq('id', requestId);
    reload();
  }

  const pendingInvites = invites.filter((i) => i.status === 'pending');
  const pastInvites = invites.filter((i) => i.status !== 'pending');
  const pendingRequests = joinRequests.filter((r) => r.status === 'pending');
  const pastRequests = joinRequests.filter((r) => r.status !== 'pending');

  if (authLoading) return null;

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <AppNavbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
        <div className="mb-6 flex items-center gap-3">
          <Bell size={22} className="text-gray-700" />
          <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
        </div>

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-gray-200" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-8">

            {/* ── Team Invites (sent to you) ───────────────────────── */}
            <section>
              <div className="mb-3 flex items-center gap-2">
                <UserPlus size={16} className="text-blue-600" />
                <h2 className="text-base font-semibold text-gray-900">
                  Team Invites
                </h2>
                {pendingInvites.length > 0 && (
                  <Badge variant="info">{pendingInvites.length} pending</Badge>
                )}
              </div>

              {pendingInvites.length === 0 && pastInvites.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-center">
                  <p className="text-sm text-gray-400">No team invites yet.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {/* Pending invites */}
                  {pendingInvites.map((invite) => (
                    <div
                      key={invite.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-blue-100 bg-blue-50 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar name={invite.invited_by_name} size="sm" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            <span className="font-semibold">{invite.invited_by_name}</span>{' '}
                            invited you to join{' '}
                            <Link
                              href={`/teams/${invite.team_id}/workspace`}
                              className="font-semibold text-blue-600 hover:underline"
                            >
                              {invite.team_name}
                            </Link>
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(invite.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => handleAcceptInvite(invite.id)}
                        >
                          <Check size={14} />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeclineInvite(invite.id)}
                        >
                          <X size={14} />
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}

                  {/* Past invites */}
                  {pastInvites.map((invite) => (
                    <div
                      key={invite.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 opacity-60"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar name={invite.invited_by_name} size="sm" />
                        <div>
                          <p className="text-sm text-gray-600">
                            Invite to{' '}
                            <span className="font-medium">{invite.team_name}</span>{' '}
                            from {invite.invited_by_name}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={invite.status === 'accepted' ? 'success' : 'danger'}
                      >
                        {invite.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* ── Join Requests (sent to teams you own) ────────────── */}
            <section>
              <div className="mb-3 flex items-center gap-2">
                <Users size={16} className="text-green-600" />
                <h2 className="text-base font-semibold text-gray-900">
                  Join Requests
                </h2>
                {pendingRequests.length > 0 && (
                  <Badge variant="success">{pendingRequests.length} pending</Badge>
                )}
              </div>

              {pendingRequests.length === 0 && pastRequests.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-center">
                  <p className="text-sm text-gray-400">
                    No join requests yet. They appear here when someone requests to join a team you own.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {/* Pending requests */}
                  {pendingRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-green-100 bg-green-50 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar name={request.requesting_user_name} size="sm" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            <span className="font-semibold">
                              {request.requesting_user_name}
                            </span>{' '}
                            wants to join{' '}
                            <Link
                              href={`/teams/${request.team_id}/workspace`}
                              className="font-semibold text-blue-600 hover:underline"
                            >
                              {request.team_name}
                            </Link>
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(request.requested_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => handleAcceptJoinRequest(request.id)}
                        >
                          <Check size={14} />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeclineJoinRequest(request.id)}
                        >
                          <X size={14} />
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}

                  {/* Past requests */}
                  {pastRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 opacity-60"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar name={request.requesting_user_name} size="sm" />
                        <div>
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">
                              {request.requesting_user_name}
                            </span>{' '}
                            requested to join{' '}
                            <span className="font-medium">{request.team_name}</span>
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={request.status === 'accepted' ? 'success' : 'danger'}
                      >
                        {request.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </section>

          </div>
        )}
      </main>
    </div>
  );
}
