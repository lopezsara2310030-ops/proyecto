input.onButtonPressed(Button.A, function () {
    vibora[2].turn(Direction.Left, 90)
})
input.onButtonPressed(Button.B, function () {
    vibora[2].turn(Direction.Left, 90)
})
let siguiente: game.LedSprite = null
let vibora: game.LedSprite[] = []
vibora = [game.createSprite(0, 2), game.createSprite(1, 2), game.createSprite(2, 2)]
basic.forever(function () {
    for (let índice = 0; índice <= 2; índice++) {
        vibora[índice].move(1)
    }
    for (let índice = 0; índice <= 1; índice++) {
        siguiente = vibora[índice + 1]
        vibora[índice].set(LedSpriteProperty.Direction, siguiente.get(LedSpriteProperty.Direction))
    }
})
