import {describe, it, expect} from 'vitest';
import {shallowMount} from '@vue/test-utils';
import Counter from '../../src/components/Counter.vue';

describe('Counter', () => {
    it('should increment count when button is clicked', async () => {
        // Arrange: mount het component
        const wrapper = shallowMount(Counter);

        // Act: simuleer een click op de button
        await wrapper.find('button').trigger('click');

        // Assert: controleer of de count is verhoogd
        expect(wrapper.text()).toContain('Count: 1');
    });

    it('should emit increment event with correct value', async () => {
        // Arrange: mount het component
        const wrapper = shallowMount(Counter);

        // Act: simuleer een click op de button
        await wrapper.find('button').trigger('click');

        // Assert: controleer of het increment event is uitgezonden
        expect(wrapper.emitted('increment')?.[0]).toStrictEqual([1]);
    });

    it('should increment count each time when button is clicked multiple times', async () => {
        // Arrange
        const wrapper = shallowMount(Counter);

        // Act: simuleer 3 clicks
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');

        // Assert: de count moet nu 3 zijn
        expect(wrapper.text()).toContain('Count: 3');
        // Assert: het event moet 3 keer zijn uitgezonden
        expect(wrapper.emitted('increment')).toHaveLength(3);
        // Assert: de payloads moeten 1, 2, 3 zijn
        expect(wrapper.emitted('increment')?.[0]).toStrictEqual([1]);
        expect(wrapper.emitted('increment')?.[1]).toStrictEqual([2]);
        expect(wrapper.emitted('increment')?.[2]).toStrictEqual([3]);
    });
});