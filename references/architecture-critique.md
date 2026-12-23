# Architecture Critique

A practical checklist for reviewing software architecture before
adding features or introducing more complexity.

## Performance

- Identify where delays actually originate.
- Measure processing time, network latency and rendering separately.
- Avoid repeating expensive operations unnecessarily.
- Compare performance before and after each optimization.

### XVO example

While working on phone-to-desktop camera streaming, we encountered
noticeable video delay and inconsistent frame rates.

An agent should investigate camera capture, video encoding, network
transmission, decoding and rendering individually before proposing
a solution.

### Is the video late or just rotated incorrectly?

Put a running stopwatch in the camera view. Record the phone scene
and desktop display together with a second device. Compare the two
readings in the same frame before and after rotating the phone.
Keep the network, camera and quality setting fixed.

- If the time gap stays stable but the picture is sideways, inspect
  orientation events, frame dimensions and display transforms.
- If the gap grows, compare capture, encode and receive statistics
  over the same interval. A steady frame rate can still hide a delay.
- If both change, test them separately. Repeat with rotation locked
  before attributing the slowdown to the network.

Record the device, browser, actual resolution and test duration.
Use a test scene without faces, pairing codes or private content.

## Scalability

- Determine which resources increase with each connected user.
- Identify operations that could become bottlenecks.
- Evaluate memory consumption and connection limits.
- Consider behavior under increased traffic.

### XVO example

A camera streaming application should distinguish connection
signaling from actual media transmission. Review whether additional
users increase server bandwidth requirements or primarily affect
individual devices.

## Reliability

- Handle unexpected disconnections.
- Provide meaningful error messages.
- Release unused resources.
- Prevent duplicate connections during retries.

### XVO example

When a phone disconnects or switches networks, the desktop should
detect the interruption, update its connection status and provide
a clear recovery path.

## Maintainability

- Identify duplicated functionality.
- Separate interface logic from processing logic.
- Keep configuration centralized.
- Avoid abstractions without a clear purpose.

### XVO example

XVO and XVO-Cam share similar camera functionality. Capture settings,
device selection and connection management are candidates for reusable
components when their requirements overlap.

## Testing

Verify behavior across different conditions.

- Slow and unstable networks
- Camera permission denial
- Portrait and landscape rotation
- Different resolutions and frame rates
- Unexpected device disconnection
- Extended streaming sessions
- Devices with limited processing power

## Review Instructions

For every significant finding, provide:

1. The observed problem
2. Supporting evidence
3. The likely root cause
4. A proposed improvement
5. Potential side effects
6. A verification method

Distinguish confirmed defects from possible risks.
Never claim an improvement without supporting evidence.
