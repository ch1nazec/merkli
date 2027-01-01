The project is messenger which should be my serious pet-project.
whenever possible I'll type changes and arhitecture here.

The approximately architecture of the project.

```
app/
├── domain/                  # Domain layer: pure business logic, no external dependencies
│   ├── entities/            # User, Chat, Message, ChatMember
│   ├── value_objects/       # MessageContent, RoomCode
│   └── repositories/        # Abstract interfaces (IUserRepository, IMessageRepository)
├── use_cases/               # Use case layer: orchestrates domain logic
│   ├── auth/                # Register, Login, RefreshToken
│   ├── chat/                # CreateChat, AddMember, LeaveChat
│   └── message/             # SendMessage, GetHistory, MarkRead
├── infrastructure/          # Infrastructure layer: framework and external concerns
│   ├── fastapi/
│   │   ├── routers/         # HTTP endpoints (thin layer)
│   │   ├── websockets/      # WebSocket endpoints + ConnectionManager
│   │   └── schemas/         # Pydantic DTOs
│   ├── database/            # SQLAlchemy models + Repository implementations
│   └── cache/               # Redis client (online status, message routing)
└── main.py
```
