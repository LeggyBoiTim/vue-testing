import {describe, it, expect} from 'vitest';
import {shallowMount} from '@vue/test-utils';
import LikeButton from '../../src/components/LikeButton.vue';

describe('LikeButton', () => {
    it('should display "🤍 Like" when mounted', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton);

        // Assert
        expect(wrapper.text()).toContain('🤍 Like');
    });

    it('should display "❤️ Liked" when button is clicked', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton);

        // Act
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.text()).toContain('❤️ Liked');
    });

    it('should display "🤍 Like" when button is clicked 2 times', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton);

        // Act
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.text()).toContain('🤍 Like');
    });

    it('should display "❤️ Liked" when button is clicked 3 times', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton);

        // Act
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.text()).toContain('❤️ Liked');
    });

    it('should emit like event with correct value', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton);

        // Act
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.emitted('like')?.[0]).toStrictEqual([]);
    });

    it('should emit unlike event with correct value', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton);

        // Act
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.emitted('unlike')?.[0]).toStrictEqual([]);
    });

    it('should alternate emitting like and unlike when clicking multiple times', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton);

        // Act
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.emitted('like')).toHaveLength(3);
        expect(wrapper.emitted('unlike')).toHaveLength(2);
        // Assert
        expect(wrapper.emitted('like')?.[0]).toStrictEqual([]);
        expect(wrapper.emitted('unlike')?.[0]).toStrictEqual([]);
        expect(wrapper.emitted('like')?.[1]).toStrictEqual([]);
        expect(wrapper.emitted('unlike')?.[1]).toStrictEqual([]);
        expect(wrapper.emitted('like')?.[2]).toStrictEqual([]);
    });

    it('should display "❤️ Liked (1)" when button is clicked and count is used', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton, { props: { count: 1 } });

        // Act
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.text()).toContain('❤️ Liked (1)');
    });

    it('should display "🤍 Like (3)" when button is clicked twice and count is used', async () => {
        // Arrange
        const wrapper = shallowMount(LikeButton, { props: { count: 3 } });

        // Act
        await wrapper.find('button').trigger('click');
        await wrapper.find('button').trigger('click');

        // Assert
        expect(wrapper.text()).toContain('🤍 Like (3)');
    });
});
