class Node {
    constructor(key, value, ttl) {
        this.key = key;
        this.value = value;
        this.expiry = Date.now() + ttl; // expiry time
        this.prev = null;
        this.next = null;
    }
}
class LRUCache {
    constructor(limit) {
        this.limit = limit;
        this.map = new Map();
        this.head = null;
        this.tail = null;
    }

   get(key) {
    if (!this.map.has(key)) return null;

    let node = this.map.get(key);

    // TTL check
    if (Date.now() > node.expiry) {
        this._remove(node);
        this.map.delete(key);
        return null;
    }

    this._remove(node);
    this._add(node);

    return node.value;
}
 set(key, value, ttl = 10000) {
    if (this.map.has(key)) {
        let node = this.map.get(key);

        node.value = value;
        node.expiry = Date.now() + ttl;

        this._remove(node);
        this._add(node);

        this.map.set(key, node); // 🔥 IMPORTANT
    } else {
        if (this.map.size >= this.limit) {
            if (this.tail) {
                this.map.delete(this.tail.key);
                this._remove(this.tail);
            }
        }

        let newNode = new Node(key, value, ttl);

        this._add(newNode);
        this.map.set(key, newNode); // 🔥 MUST
    }
}
    _add(node) {
        node.next = this.head;
        node.prev = null;

        if (this.head) this.head.prev = node;
        this.head = node;

        if (!this.tail) this.tail = node;
    }

   _remove(node) {
    if (!node) return;

    if (node.prev) node.prev.next = node.next;
    else this.head = node.next;

    if (node.next) node.next.prev = node.prev;
    else this.tail = node.prev;

    // 🔥 VERY IMPORTANT (missing tha)
    node.prev = null;
    node.next = null;
}

delete(key){

   const node=this.map.get(key);

   if(!node) return;

   this._remove(node);

   this.map.delete(key);
}
getAll() {
    let result = [];
    let current = this.head;

    while (current) {
        result.push({
            key: current.key,
            value: current.value,
            ttl: Math.max(
                0,
                Math.floor((current.expiry - Date.now()) / 1000)
            )
        });

        current = current.next;
    }

    return result;
}
}

module.exports = LRUCache;