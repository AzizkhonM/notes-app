<?php

use App\Models\Note;
use App\Models\User;

test('a user can see only their own notes', function () {
    $user = User::factory()->create();
    $mine = Note::factory()->for($user)->create(['title' => 'Mine']);
    Note::factory()->create(['title' => 'Someone else']);

    $this->actingAs($user)
        ->get(route('notes.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('notes/index')
            ->has('notes', 1)
            ->where('notes.0.id', $mine->id)
        );
});

test('a user can add a note', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('notes.store'), ['title' => 'Buy milk', 'body' => '2 liters'])
        ->assertRedirect();

    $this->assertDatabaseHas('notes', [
        'user_id' => $user->id,
        'title' => 'Buy milk',
    ]);
});

test('a user can edit their note', function () {
    $user = User::factory()->create();
    $note = Note::factory()->for($user)->create();

    $this->actingAs($user)
        ->put(route('notes.update', $note), ['title' => 'Updated', 'body' => 'New text'])
        ->assertRedirect();

    expect($note->fresh()->title)->toBe('Updated');
});

test('a user can delete their note', function () {
    $user = User::factory()->create();
    $note = Note::factory()->for($user)->create();

    $this->actingAs($user)
        ->delete(route('notes.destroy', $note))
        ->assertRedirect();

    $this->assertDatabaseMissing('notes', ['id' => $note->id]);
});

test('a user cannot edit or delete someone else\'s note', function () {
    $user = User::factory()->create();
    $note = Note::factory()->create();

    $this->actingAs($user)
        ->put(route('notes.update', $note), ['title' => 'Hack'])
        ->assertForbidden();

    $this->actingAs($user)
        ->delete(route('notes.destroy', $note))
        ->assertForbidden();
});