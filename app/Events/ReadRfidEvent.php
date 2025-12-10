<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ReadRfidEvent implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * Create a new event instance.
     */
    public function __construct(
        public string $card_id,
        public string $status,
        public string $message,
    ) {}

    public function broadcastOn()
    {
        return new Channel('read-rfid-channel'); // public channel
    }

    // optional: nama event di FE tetap 'ReadRfid'
    public function broadcastAs()
    {
        return 'ReadRfidEvent';
    }

    // optional: payload yang rapi
    public function broadcastWith(): array
    {
        return [
            'card_id' => $this->card_id,
            'status' => $this->status,
            'message' => $this->message,
        ];
    }
}
