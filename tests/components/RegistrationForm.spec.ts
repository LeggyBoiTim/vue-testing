import {describe, it, expect} from 'vitest';
import {shallowMount} from '@vue/test-utils';
import RegistrationForm from '../../src/components/RegistrationForm.vue';

describe('RegistrationForm', () => {
    it('should have empty fields upon mounting', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const emailInput = wrapper.find('#email');
        const passwordInput = wrapper.find('#password');
        const confirmPasswordInput = wrapper.find('#confirmPassword');

        // Act

        // Assert
        expect((emailInput.element as HTMLInputElement).value).toBe('');
        expect((passwordInput.element as HTMLInputElement).value).toBe('');
        expect((confirmPasswordInput.element as HTMLInputElement).value).toBe('');
    });

    it('should have acceptTerms unchecked upon mounting', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const acceptTermsCheckbox = wrapper.find('#acceptTerms');

        // Act

        // Assert
        expect((acceptTermsCheckbox.element as HTMLInputElement).checked).toBe(false);
    });

    it('should mount without any errors', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);

        // Act

        // Assert
        expect(wrapper.exists()).toBe(true);
    });

    it('should throw an error when form is submitted with unmatching passwords', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const emailInput = wrapper.find('#email');
        const passwordInput = wrapper.find('#password');
        const confirmPasswordInput = wrapper.find('#confirmPassword');
        const acceptTermsInput = wrapper.find('#acceptTerms');
        const form = wrapper.find('form');

        // Act
        await emailInput.setValue('user@example.com');
        await passwordInput.setValue('secret123');
        await confirmPasswordInput.setValue('secret12345');
        await acceptTermsInput.setValue(true);
        await form.trigger('submit');

        // Assert
        expect(wrapper.find('.error').text()).toBe('Wachtwoorden komen niet overeen');
        expect(wrapper.emitted('submit')).toBeFalsy();
    });

    it('should throw an error when form is submitted with unchecked acceptTerms', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const emailInput = wrapper.find('#email');
        const passwordInput = wrapper.find('#password');
        const confirmPasswordInput = wrapper.find('#confirmPassword');
        const form = wrapper.find('form');

        // Act
        await emailInput.setValue('user@example.com');
        await passwordInput.setValue('secret123');
        await confirmPasswordInput.setValue('secret123');
        await form.trigger('submit');

        // Assert
        expect(wrapper.find('.error').text()).toBe('Je moet de voorwaarden accepteren');
        expect(wrapper.emitted('submit')).toBeFalsy();
    });

    it('should throw an error when a field is empty', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const emailInput = wrapper.find('#email');
        const passwordInput = wrapper.find('#password');
        const confirmPasswordInput = wrapper.find('#confirmPassword');
        const acceptTermsInput = wrapper.find('#acceptTerms');
        const form = wrapper.find('form');

        // Act
        await emailInput.setValue('');
        await passwordInput.setValue('secret123');
        await confirmPasswordInput.setValue('secret123');
        await acceptTermsInput.setValue(true);
        await form.trigger('submit');

        // Assert
        expect(wrapper.find('.error').text()).toBe('Vul alle velden in');
        expect(wrapper.emitted('submit')).toBeFalsy();
    });

    it('should update email when user types in email field', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const emailInput = wrapper.find('#email');

        // Act
        await emailInput.setValue('test@example.com');

        // Assert
        expect((emailInput.element as HTMLInputElement).value).toBe('test@example.com');
    });

    it('should update password when user types in password field', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const passwordInput = wrapper.find('#password');

        // Act
        await passwordInput.setValue('secret123');

        // Assert
        expect((passwordInput.element as HTMLInputElement).value).toBe('secret123');
    });

    it('should update confirmPassword when user types in confirmPassword field', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const confirmPasswordInput = wrapper.find('#confirmPassword');

        // Act
        await confirmPasswordInput.setValue('secret123');

        // Assert
        expect((confirmPasswordInput.element as HTMLInputElement).value).toBe('secret123');
    });

    it('should update acceptTerms when user types in acceptTerms field', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const acceptTermsInput = wrapper.find('#acceptTerms');

        // Act
        await acceptTermsInput.setValue(true);

        // Assert
        expect((acceptTermsInput.element as HTMLInputElement).checked).toBe(true);
    });

    it('should emit submit event with email, password, confirmPassword and acceptTerms when form is submitted', async () => {
        // Arrange
        const wrapper = shallowMount(RegistrationForm);
        const emailInput = wrapper.find('#email');
        const passwordInput = wrapper.find('#password');
        const confirmPasswordInput = wrapper.find('#confirmPassword');
        const acceptTermsInput = wrapper.find('#acceptTerms');
        const form = wrapper.find('form');

        // Act
        await emailInput.setValue('user@example.com');
        await passwordInput.setValue('secret123');
        await confirmPasswordInput.setValue('secret123');
        await acceptTermsInput.setValue(true);
        await form.trigger('submit');

        // Assert
        expect(wrapper.emitted('submit')?.[0]).toStrictEqual([
            {email: 'user@example.com', password: 'secret123', confirmPassword: 'secret123', acceptTerms: true},
        ]);
    });
});