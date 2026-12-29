import { useEffect, useRef } from 'react'

import { flowerOptions } from '../data/bouquetOptions'

function drawEllipse(
    ctx,
    x,
    y,
    radiusX,
    radiusY,
    rotation,
    color
) {
    ctx.beginPath()

    ctx.ellipse(
        x,
        y,
        radiusX,
        radiusY,
        rotation,
        0,
        Math.PI * 2
    )

    ctx.fillStyle = color
    ctx.fill()
}

function drawFlower(ctx, type, x, y, color) {
    ctx.save()
    ctx.translate(x, y)

    if (type === 'rose') {
        for (let index = 0; index < 8; index++) {
            ctx.save()
            ctx.rotate(index * Math.PI / 4)

            drawEllipse(
                ctx, 0, -13, 14, 22, 0, color
            )

            ctx.restore()
        }

        for (let index = 0; index < 5; index++) {
            ctx.save()
            ctx.rotate(index * Math.PI * 2 / 5)

            drawEllipse(
                ctx, 0, -7, 9, 13, 0, '#F3B8C8'
            )

            ctx.restore()
        }

        drawEllipse(
            ctx, 0, 0, 8, 8, 0, color
        )
    }

    if (type === 'tulip') {
        ctx.fillStyle = color

        ctx.beginPath()
        ctx.moveTo(-24, -24)
        ctx.quadraticCurveTo(-5, -34, 0, -18)
        ctx.quadraticCurveTo(12, -36, 24, -24)
        ctx.lineTo(22, 5)
        ctx.quadraticCurveTo(0, 40, -22, 5)
        ctx.closePath()
        ctx.fill()

        ctx.strokeStyle = '#FFF5F2'
        ctx.lineWidth = 2

        ctx.beginPath()
        ctx.moveTo(0, -17)
        ctx.quadraticCurveTo(-10, 10, 0, 25)
        ctx.stroke()
    }

    if (type === 'daisy') {
        for (let index = 0; index < 8; index++) {
            ctx.save()
            ctx.rotate(index * Math.PI / 4)

            drawEllipse(
                ctx, 0, -17, 9, 19, 0, '#FFFDF7'
            )

            ctx.restore()
        }

        drawEllipse(
            ctx, 0, 0, 11, 11, 0, '#D4A744'
        )
    }

    ctx.restore()
}

function BouquetPreview({
    quantities,
    flowerColor,
    wrappingColor,
    ribbonColor,
}) {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas?.getContext('2d')

        if (!ctx) return

        ctx.clearRect(0, 0, 420, 500)

        // Background
        const background = ctx.createLinearGradient(
            0, 0, 420, 500
        )

        background.addColorStop(0, '#FFF8F5')
        background.addColorStop(1, '#F6D1D3')

        ctx.fillStyle = background
        ctx.fillRect(0, 0, 420, 500)

        // Create flower list
        const flowers = flowerOptions.flatMap(
            flower => Array.from(
                {
                    length: quantities[flower.id] || 0,
                },
                () => flower.id
            )
        )

        // Different flower positions
        const positions = flowers.map((type, index) => {
            const angle = index * 2.4

            const radius = Math.min(
                115,
                Math.sqrt(index) * 35
            )

            return {
                type,
                x: 210 + Math.cos(angle) * radius,
                y: 155 + Math.sin(angle) * radius * 0.65,
            }
        })

        if (positions.length === 0) return

        // Shadow
        drawEllipse(
            ctx, 210, 462, 92, 12, 0,
            'rgba(89, 66, 55, 0.12)'
        )

        // Stems
        positions.forEach(({ x, y }) => {
            ctx.strokeStyle = '#74884C'
            ctx.lineWidth = 5
            ctx.lineCap = 'round'

            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.quadraticCurveTo(
                x,
                265,
                210,
                380
            )

            ctx.stroke()

            drawEllipse(
                ctx,
                x + 12,
                y + 47,
                11,
                30,
                -0.7,
                '#829454'
            )
        })

        // Wrapping paper
        ctx.fillStyle = wrappingColor

        ctx.beginPath()
        ctx.moveTo(55, 220)
        ctx.lineTo(210, 300)
        ctx.lineTo(365, 220)
        ctx.lineTo(260, 450)
        ctx.lineTo(160, 450)
        ctx.closePath()
        ctx.fill()

        // Wrapping folds
        ctx.fillStyle = 'rgba(255, 255, 255, 0.40)'

        ctx.beginPath()
        ctx.moveTo(55, 220)
        ctx.lineTo(210, 340)
        ctx.lineTo(160, 450)
        ctx.closePath()
        ctx.fill()

        ctx.strokeStyle = '#C28B47'
        ctx.lineWidth = 2

        ctx.beginPath()
        ctx.moveTo(55, 220)
        ctx.lineTo(210, 300)
        ctx.lineTo(365, 220)
        ctx.stroke()

        // Flowers
        positions.forEach(({ type, x, y }) => {
            drawFlower(
                ctx,
                type,
                x,
                y,
                flowerColor
            )
        })

        // Ribbon
        ctx.fillStyle = ribbonColor

        ctx.beginPath()
        ctx.moveTo(210, 350)
        ctx.bezierCurveTo(
            105, 280,
            110, 410,
            210, 365
        )
        ctx.bezierCurveTo(
            310, 410,
            315, 280,
            210, 350
        )
        ctx.fill()

        // Ribbon tails
        ctx.beginPath()
        ctx.moveTo(201, 359)
        ctx.lineTo(163, 413)
        ctx.lineTo(195, 400)
        ctx.lineTo(210, 375)
        ctx.lineTo(230, 400)
        ctx.lineTo(258, 413)
        ctx.lineTo(219, 359)
        ctx.closePath()
        ctx.fill()

        drawEllipse(
            ctx, 210, 359, 13, 12, 0, ribbonColor
        )

    }, [
        quantities,
        flowerColor,
        wrappingColor,
        ribbonColor,
    ])

    return (
        <div
            className="overflow-hidden rounded-card
                bg-brand-blush/30 shadow-soft"
        >

            <canvas
                ref={canvasRef}
                width={420}
                height={500}
                role="img"
                aria-label="Live illustration of your custom bouquet"
                className="block h-auto w-full"
            />

        </div>
    )
}

export default BouquetPreview