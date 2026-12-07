import { TestBed } from '@angular/core/testing';
import { AssessmentState } from './assessment-state';
import { SECTIONS } from './assessment.model';

describe('AssessmentState', () => {
  let state: AssessmentState;

  beforeEach(() => {
    state = TestBed.inject(AssessmentState);
  });

  it('follows the section order from docs/03', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual([
      'identification',
      'history',
      'health',
      'careHabits',
      'hairConcerns',
      'hairCharacteristics',
    ]);
  });

  it('starts on the first section', () => {
    expect(state.currentStep()).toBe(0);
    expect(state.isFirst()).toBe(true);
    expect(state.isLast()).toBe(false);
  });

  it('clamps navigation at both ends', () => {
    state.previous();
    expect(state.currentStep()).toBe(0);

    for (let i = 0; i < SECTIONS.length + 2; i++) state.next();
    expect(state.currentStep()).toBe(SECTIONS.length - 1);
    expect(state.isLast()).toBe(true);
  });

  it('preserves answers while navigating between sections', () => {
    state.saveSection('identification', { name: 'Fictitious Client' });
    state.next();
    state.next();
    state.previous();
    state.previous();
    expect(state.draft().identification).toEqual({ name: 'Fictitious Client' });
  });

  it('jumps straight to a section by id', () => {
    state.goTo('health');
    expect(state.currentSection().id).toBe('health');
  });

  it('resets the step and the answers', () => {
    state.saveSection('history', { example: 'fictitious value' });
    state.next();
    state.reset();
    expect(state.currentStep()).toBe(0);
    expect(state.draft().history).toEqual({});
  });
});
