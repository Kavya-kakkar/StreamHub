from mongoengine import Document, StringField, BooleanField, ListField, DateTimeField, DateField, IntField, EmbeddedDocument, EmbeddedDocumentField

class Users(Document):
    email = StringField(required = True, unique = True)
    password = StringField(required = True) # In hashcode


class WatcherUser(Document):
    username = StringField(required = True)
    banner = StringField() # Image path
    profile_pic = StringField() # Image path
    isStreamer = BooleanField(default = False)
    likedStreams = ListField(StringField()) # Object ID for streams.


class Notification(Document):
    message = StringField(required = True)
    isRead = BooleanField(default = False)
    date = DateField(required = True)


class StreamerProfile(Document):
    streamerID = StringField(required = True) # Id of user in watcher
    channelName = StringField(required = True)


class Streams(EmbeddedDocument):
    title = StringField(required =  True)
    description = StringField(required = True)
    thumbnail = StringField(required = True) # Image path
    category = StringField()
    url = StringField(required = True)
    isLive = BooleanField(default = True)
    startedAt = DateTimeField(required = True)
    endedAt = DateTimeField()
    viewers = ListField(StringField()) # Watcher user username
    likes = IntField(default = 0)


class Messages(EmbeddedDocument):
    senderName = StringField(required = True) # Watcher user name
    message = StringField(required = True)


class Chats(Document):
    chat = ListField(EmbeddedDocumentField(Messages))

