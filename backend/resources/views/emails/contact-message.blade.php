A new message was submitted on the contact form.

Name: {{ $payload['firstName'] }} {{ $payload['lastName'] }}
Email: {{ $payload['email'] }}
Phone: {{ $payload['phone'] }}
Privacy consent: Yes

Message:
{{ $payload['message'] }}
