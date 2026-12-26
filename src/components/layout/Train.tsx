// The two themes share the same 1672 × 941 drawing. Keep the wire, bridge
// and handrail in the original background. Only the train passes behind them.
const units = "scale(" + 1 / 1672 + " " + 1 / 941 + ")";

export function Train() {
  return (
    <div className="skyline" aria-hidden="true">
      <svg width="0" height="0" focusable="false">
        <defs>
          <clipPath id="carriage" clipPathUnits="objectBoundingBox">
            <path transform={units} d="
              M 634 708 Q 629 665 638 594
              C 643 522 654 453 675 399
              Q 690 350 719 337 Q 740 325 802 320
              Q 876 313 941 325 Q 953 327 965 334
              L 1044 374 L 1058 376 L 1112 403 L 1118 410 L 1157 429
              Q 1170 431 1183 438 L 1255 461 L 1261 466 L 1300 480
              Q 1310 481 1320 485 L 1377 499 L 1386 503 L 1435 515
              L 1447 516 L 1539 535 L 1612 546 L 1672 555
              V 611 C 1491 610 1305 618 1162 644
              Q 1031 664 969 711 Q 937 736 857 737
              L 698 732 L 655 729 L 653 721 Q 635 721 634 708 Z" />
          </clipPath>
          <clipPath id="bridge" clipPathUnits="objectBoundingBox">
            <path transform={units} d="
              M 0 0 H 1672 V 611
              C 1491 610 1305 618 1162 644
              C 1056 661 981 686 942 743
              Q 900 800 896 941 H 0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="track">
        <div className="train" />
      </div>
    </div>
  );
}
