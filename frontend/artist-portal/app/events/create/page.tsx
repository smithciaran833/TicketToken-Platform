import EventWizard from '@/components/events/wizard/event-wizard';

export default function CreateEventPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Create New Event</h1>
        <p className="text-gray-600">Set up your event in 5 simple steps</p>
      </div>
      
      <EventWizard />
    </div>
  );
}
