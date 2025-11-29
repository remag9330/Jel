import { BetterEventTarget } from "../utils/betterEventTarget";
import {
  currentDateTimeString,
  type DateTimeString,
} from "../utils/dateString";
import type { LogEvent } from "./events";

type StorageEvents = {
  dataChanged: undefined;
};

export class Storage extends BetterEventTarget<StorageEvents> {
  private _db: IDBDatabase;

  constructor(db: IDBDatabase) {
    super();
    this._db = db;
  }

  getEventsWithinTimeframe(
    startTime: DateTimeString,
    endTime: DateTimeString
  ): Promise<LogEvent[]> {
    const transaction = this._db.transaction("events", "readonly");
    const store = transaction.objectStore("events");
    const index = store.index("by_timestamp");
    const range = IDBKeyRange.bound(startTime, endTime, false, true);
    const req = index.getAll(range);

    return new Promise<LogEvent[]>((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  add(newEvent: LogEvent): Promise<void> {
    this.checkIdIsInvalid(newEvent);

    newEvent.id = crypto.randomUUID();

    const transaction = this._db.transaction("events", "readwrite");
    const store = transaction.objectStore("events");
    const req = store.add(newEvent);

    return new Promise<void>((resolve, reject) => {
      req.onsuccess = () => {
        this.fireDataChanged();
        resolve();
      };
      req.onerror = () => reject(req.error);
    });
  }

  update(event: LogEvent): Promise<void> {
    this.checkIdIsValid(event);

    const transaction = this._db.transaction("events", "readwrite");
    const store = transaction.objectStore("events");
    const req = store.put(event);
    return new Promise<void>((resolve, reject) => {
      req.onsuccess = () => {
        this.fireDataChanged();
        resolve();
      };
      req.onerror = () => reject(req.error);
    });
  }

  /**@deprecated Probably want to soft delete instead */
  hardDelete(event: LogEvent): Promise<void> {
    this.checkIdIsValid(event);

    const transaction = this._db.transaction("events", "readwrite");
    const store = transaction.objectStore("events");
    const req = store.delete(event.id);
    return new Promise<void>((resolve, reject) => {
      req.onsuccess = () => {
        this.fireDataChanged();
        resolve();
      };
      req.onerror = () => reject(req.error);
    });
  }

  softDelete(event: LogEvent): Promise<void> {
    this.checkIdIsValid(event);

    event.deleted_at = currentDateTimeString();
    return this.update(event);
  }

  private checkIdIsValid(e: LogEvent) {
    if (!e.id) {
      throw new Error("Event has no ID");
    }
  }

  private checkIdIsInvalid(e: LogEvent) {
    if (e.id) {
      throw new Error("Event has an ID when it shouldn't");
    }
  }

  private fireDataChanged() {
    this.dispatchEvent("dataChanged", undefined);
  }

  static openStorage(): Promise<Storage> {
    return new Promise<Storage>((resolve, reject) => {
      const request = indexedDB.open("day-event-logger", 1);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        const store = db.createObjectStore("events", { keyPath: "id" });
        store.createIndex("by_timestamp", "timestamp", { unique: false });
        store.createIndex("by_startTime", "startTime", { unique: false });
        store.createIndex("by_endTime", "endTime", { unique: false });
      };

      request.onsuccess = () => {
        const db = request.result;
        resolve(new Storage(db));
      };

      request.onerror = () => {
        reject(request.error);
      };
    });
  }

  static async persistStorageIfNecessary(): Promise<void> {
    if (await navigator.storage.persisted()) {
      console.log("Storage is already persisted.");
      return;
    }

    if (await navigator.storage.persist()) {
      console.log("Storage is now persisted.");
    } else {
      console.log(
        "Storage cannot be persisted - this may resolve itself in the future."
      );
    }
  }
}
