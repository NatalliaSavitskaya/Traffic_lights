# Project README

## Running Jest Tests

Set up **chai**:
```bash
npm install chai --save-dev
```
Then run tests with the following command:
```bash
npm test
```

## Bug reporting

### Bug: TrafficLight_next_DoesNotLoop
**Short description:** The "next" method does not loop the color switching in a cycle.<br>
**Expected result:** Applying the next method to the red color switches it to green.<br>
**Actual result:** Applying the next method to the red color throws an error.<br>

### Bug: TrafficLight_colorAmount_returnsWrongAmountOfColors
**Short description:** Wrong calculations in "colorAmount" method.<br>
**Expected result:** "colorAmount" method returns the amount of available colors.<br>
**Actual result:** "colorAmount" method returns the amount of available colors increased by 1.<br>

## Task resolved in the project

**Task:** cover class TrafficLight by unit tests

**Steps:**

1. Create file trafficLight.js and add code below
2. Create separate file which will contain unit tests for class TrafficLight. Unit tests should cover all functions in class TrafficLight (test file should contains minimum 8 test cases).
3. For unit tests implementation use Jest and Chai
4. Add script in package.json file to launch all unit tests
5. Create README.md file and add all found bug in it (check template for bugs below)

**Notes:**

-All source code must be in GitLab

-There should be a commit to the repository every day. Commit should reflect the essence of the changes.

**Template for bug report:**
```bash
Short description:
Expected result:
Actual result:
```
```bash
Class TrafficLight

class TrafficLight {
constructor() {
this.lightIndex = 0
}

    static get colors() {
        return ['green', 'yellow', 'red']
    }

    get light() {
        return TrafficLight.colors[this.lightIndex]
    }

    get colorsAmount() {
        return ++TrafficLight.colors.length
    }

    setLight(index) {
        this.lightIndex = index;
    }

    next() {
        this.lightIndex++
        if (this.lightIndex > TrafficLight.colors.length) {
            this.lightIndex = 0
        }
    }

    isGreenActive() {
        return this.light === 'green'
    }

    isYellowActive() {
        return this.light === 'yellow'
    }

    isRedActive() {
        return this.light === 'red'
    }
}

module.exports = TrafficLight
```