export class BetterEventTarget<T extends Record<string, unknown>> {
  private _eventTarget = new EventTarget();
  /**
   * The **`addEventListener()`** method of the EventTarget interface sets up a function that will be called whenever the specified event is delivered to the target.
   *
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/addEventListener)
   */
  addEventListener<TEventType extends keyof T & string>(
    type: TEventType,
    callback: (evt: T[TEventType]) => void | null,
    options?: AddEventListenerOptions | boolean
  ): void {
    return this._eventTarget.addEventListener(
      type,
      callback as EventListener,
      options
    );
  }
  /**
   * The **`dispatchEvent()`** method of the EventTarget sends an Event to the object, (synchronously) invoking the affected event listeners in the appropriate order.
   *
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/dispatchEvent)
   */
  dispatchEvent<TEventType extends keyof T & string>(
    eventType: TEventType,
    eventData: T[TEventType] extends Record<"type", unknown>
      ? Omit<T[TEventType], "type">
      : undefined
  ): boolean {
    const evt = new CustomEvent(eventType, eventData);
    return this._eventTarget.dispatchEvent(evt);
  }
  /**
   * The **`removeEventListener()`** method of the EventTarget interface removes an event listener previously registered with EventTarget.addEventListener() from the target.
   *
   * [MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/removeEventListener)
   */
  removeEventListener<TEventType extends keyof T & string>(
    type: TEventType,
    callback: (evt: T[TEventType]) => void | null,
    options?: AddEventListenerOptions | boolean
  ): void {
    return this._eventTarget.removeEventListener(
      type,
      callback as EventListener,
      options
    );
  }
}
