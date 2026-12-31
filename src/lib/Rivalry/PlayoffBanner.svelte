<script>
    import { trophySVG, SPARK } from './playoffTrophy';

    // tier: 'gold' (the championship), 'silver' (the semi-finals) or 'bronze' (an earlier round)
    export let tier = 'bronze', label = '';

    $: trophy = trophySVG(tier == 'gold' ? 'football' : 'cup', tier);
    $: sparkles = tier == 'gold' ? SPARK + SPARK + SPARK : '';
</script>

<style>
    /* the three metals; the trophies and the banner are painted from these */
    .gold { --po-shine: #ffffff; --po-hi: #fff3b8; --po-mid: #ffcf3f; --po-lo: #c98a00; --po-deep: #6a4200; --po-glow: rgba(255, 200, 60, 0.45); }
    .silver { --po-shine: #ffffff; --po-hi: #f2f6fa; --po-mid: #c9d4df; --po-lo: #7c8b9c; --po-deep: #3d4856; --po-glow: rgba(200, 214, 228, 0.4); }
    .bronze { --po-shine: #fff1e0; --po-hi: #ffd6a8; --po-mid: #dc8a45; --po-lo: #95531f; --po-deep: #4e290a; --po-glow: rgba(220, 138, 69, 0.4); }

    /* the trophies stand on the banner and rise above it, so it leaves room overhead */
    .banner {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 38px;
        max-width: 600px;
        margin: 58px auto 12px;
        border-radius: 10px;
        border: 1.5px solid var(--po-mid);
        background: linear-gradient(180deg, var(--po-shine) 0%, var(--po-hi) 14%, var(--po-mid) 46%, var(--po-lo) 100%);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.85), inset 0 -5px 8px -4px var(--po-deep), 0 0 0 1px var(--po-deep), 0 10px 24px -14px var(--po-glow);
    }

    /* the gloss: a band of light across the metal */
    .banner::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: inherit;
        pointer-events: none;
        background: linear-gradient(104deg, transparent 22%, rgba(255, 255, 255, 0.5) 34%, transparent 44%, transparent 62%, rgba(255, 255, 255, 0.28) 70%, transparent 78%);
    }

    .title {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        max-width: calc(100% - 176px);
        font-size: 13.5px;
        font-weight: 900;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        white-space: nowrap;
        overflow: hidden;
        color: var(--po-deep);
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.55);
    }

    .rule {
        width: 22px;
        height: 2px;
        border-radius: 2px;
        flex: none;
        background: var(--po-deep);
        opacity: 0.5;
    }

    .trophy {
        position: absolute;
        bottom: -5px;
        width: 69px;
        height: 92px;
        pointer-events: none;
        filter: drop-shadow(0 4px 5px rgba(0, 0, 0, 0.45));
    }

    .left { left: 6px; }
    .right { right: 6px; transform: scaleX(-1); }

    .trophy :global(.la-po-svg) {
        width: 100%;
        height: 100%;
        display: block;
        overflow: visible;
    }

    .trophy :global(.la-po-spark) {
        position: absolute;
        width: 12px;
        height: 12px;
        color: #fff;
        filter: drop-shadow(0 0 3px var(--po-mid));
        animation: twinkle 2.8s ease-in-out infinite;
    }

    .trophy :global(.la-po-spark:nth-of-type(2)) { top: -7px; right: -9px; }
    .trophy :global(.la-po-spark:nth-of-type(3)) { top: 30px; left: -10px; width: 8px; height: 8px; animation-delay: 0.9s; }
    .trophy :global(.la-po-spark:nth-of-type(4)) { top: 8px; left: 2px; width: 6px; height: 6px; animation-delay: 1.7s; }

    @keyframes twinkle {
        0%, 100% { opacity: 0.95; transform: scale(1); }
        50% { opacity: 0.35; transform: scale(0.6); }
    }

    @media (prefers-reduced-motion: reduce) {
        .trophy :global(.la-po-spark) { animation: none; }
    }

    @media (max-width: 600px) {
        .banner { height: 34px; margin-top: 46px; }
        .title { font-size: 12px; letter-spacing: 0.13em; gap: 7px; max-width: calc(100% - 132px); }
        .rule { width: 12px; }
        .trophy { width: 54px; height: 72px; bottom: -4px; }
        .left { left: 3px; }
        .right { right: 3px; }
    }
</style>

<div class="banner {tier}" role="img" aria-label={label}>
    <span class="trophy left">{@html trophy}{@html sparkles}</span>
    <span class="title"><span class="rule"></span>{label}<span class="rule"></span></span>
    <span class="trophy right">{@html trophy}{@html sparkles}</span>
</div>
