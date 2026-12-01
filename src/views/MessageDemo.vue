<script>
import Message from "../components/Message.vue";

export default {
  name: "MessageDemo",
  components: {
    Message
  }
};
</script>

<template>
  <section class="section">
    <div class="container">
      <h1 class="title">Message komponendi demo</h1>
      <p class="subtitle">Korduvkasutatav Vue komponent Bulma kujundusega</p>

      <h2 class="title is-4">Erinevad värvid</h2>
      <Message color="primary">See on primary message.</Message>
      <Message color="link">See on link message.</Message>
      <Message color="info">See on info message.</Message>
      <Message color="success">See on success message.</Message>
      <Message color="warning">See on warning message.</Message>
      <Message color="danger">See on danger message.</Message>

      <h2 class="title is-4 mt-5">Erinevad suurused</h2>
      <Message color="info" size="small">Väike message.</Message>
      <Message color="success" size="normal">Tavaline message.</Message>
      <Message color="warning" size="medium">Keskmine message.</Message>
      <Message color="danger" size="large">Suur message.</Message>

      <h2 class="title is-4 mt-5">Slot'i erinevad kasutusviisid</h2>
      <Message color="success">
        <strong>Õnnestus!</strong>
        <p>Andmed salvestati edukalt.</p>
      </Message>
      <Message color="danger">
        <strong>Viga!</strong>
        <p>Midagi läks valesti. Proovi uuesti.</p>
      </Message>
      <Message color="info">
        <p>Slot'i sisse saab panna ka mitu HTML-elementi.</p>
        <button class="button is-small is-info mt-2">Näidisnupp</button>
      </Message>

      <p class="has-text-grey is-size-7 mt-5">
        Värvi lubatud väärtused: primary, link, info, success, warning, danger.
        Suuruse lubatud väärtused: small, normal, medium, large.
      </p>
    </div>
  </section>
</template>
