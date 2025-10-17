const { expect } = require('chai')
const TrafficLight = require('./trafficLight')

describe('TrafficLight Class', () => {
    let trafficLight

    beforeEach(() => {
        trafficLight = new TrafficLight()
    })

    it('green is the default light', () => {
        expect(trafficLight.light).to.equal('green')
    })

    it('"light" method returns one of the valid colors', () => {
        const validColors = ['green', 'yellow', 'red']
        expect(validColors).to.include(trafficLight.light)
    })

    it('"colors" method returns all available colors', () => {
        expect(TrafficLight.colors).to.deep.equal(['green', 'yellow', 'red'])
    })

   it('color is changed to yellow when "setLight" method is called', () => {
        trafficLight.setLight(1)
        expect(trafficLight.light).to.equal('yellow')
    })

    it('color is changed to red when "setLight" method is called', () => {
        trafficLight.setLight(2)
        expect(trafficLight.light).to.equal('red')
    })

    it('"next" method switches the light from green to yellow', () => {
        trafficLight.next()
        expect(trafficLight.light).to.equal('yellow')
    })

    it('"next" method switches the light from yellow to red', () => {
        trafficLight.next()
        trafficLight.next()
        expect(trafficLight.light).to.equal('red')
    })

    it.skip('"next" method switches the light from red to green', () => {
        // TODO: fix the bug #TrafficLight_next_DoesNotLoop: [README.md#bug-trafficlight_next_does_not_loop](./README.md#bug-trafficlight_next_does_not_loop)
        trafficLight.next()
        trafficLight.next()
        trafficLight.next()
        expect(trafficLight.light).to.equal('green')
    })

    it('"isGreenActive" method returns "true" when green is active', () => {
        trafficLight.setLight(0)
        expect(trafficLight.isGreenActive()).to.be.true
        expect(trafficLight.isYellowActive()).to.be.false
        expect(trafficLight.isRedActive()).to.be.false
    })

    it('"isYellowActive" returns "true" when yellow is active', () => {
        trafficLight.setLight(1)
        expect(trafficLight.isYellowActive()).to.be.true
        expect(trafficLight.isGreenActive()).to.be.false
        expect(trafficLight.isRedActive()).to.be.false
    })

    it('"isRedActive" returns "true" when red is active', () => {
        trafficLight.setLight(2)
        expect(trafficLight.isRedActive()).to.be.true
        expect(trafficLight.isGreenActive()).to.be.false
        expect(trafficLight.isYellowActive()).to.be.false
    })

    it.skip('"colorsAmount" returns the amount of available colors', () => {
        // TODO: fix the bug #TrafficLight_colorAmount_returnsWrongAmountOfColors: [README.md#bug-trafficlight_next_does_not_loop](./README.md#bug-trafficlight_next_does_not_loop)
        expect(trafficLight.colorsAmount).to.equal(TrafficLight.colors.length)
    })
})
