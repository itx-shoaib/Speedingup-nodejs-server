# Redis Caching Node.js Server

This is the simplest project of Redis in which I have cache 1 API data and made the server faster than before.

## Redis Basics & Data Types for Learning/Revision

Redis is an in-memory data structure store, commonly used as a database, cache, and message broker. Below are some of the fundamental data types and their common methods.

### 1. Strings
The most basic Redis data type. Can hold any kind of data (text, numbers, serialized objects).
- `SET key value`: Sets the value of a key.
- `GET key`: Gets the value of a key.
- `SETEX key seconds value`: Sets the value and an expiration time for a key.
- `DEL key`: Deletes a key.

### 2. Hashes
Hashes are perfect for representing objects (maps between string fields and string values).
- `HSET key field value`: Sets the value of a hash field.
- `HGET key field`: Gets the value of a specific hash field.
- `HGETALL key`: Gets all fields and values in a hash.
- `HDEL key field`: Deletes a field from a hash.

### 3. Lists
Lists of strings, sorted by insertion order. Great for queues.
- `LPUSH key value`: Adds a value to the beginning of a list.
- `RPUSH key value`: Adds a value to the end of a list.
- `LPOP key`: Removes and returns the first element.
- `RPOP key`: Removes and returns the last element.
- `LRANGE key start stop`: Gets a range of elements.

### 4. Sets
Unordered collections of unique strings. Perfect for maintaining unique items.
- `SADD key member`: Adds a member to a set.
- `SMEMBERS key`: Gets all members in a set.
- `SISMEMBER key member`: Checks if a value is a member of a set.
- `SREM key member`: Removes a member from a set.

### 5. Sorted Sets (ZSets)
Similar to Sets, but every member receives a score used to sort them from smallest to greatest.
- `ZADD key score member`: Adds a member with a score.
- `ZRANGE key start stop`: Gets a range of members by their position.
- `ZSCORE key member`: Gets the score of a specific member.

## Methods used in this project's caching strategy:
- `client.get(key)`: To check if data already exists in the cache.
- `client.setEx(key, seconds, stringifiedData)`: To save data into the cache for a specific duration so it expires automatically.
