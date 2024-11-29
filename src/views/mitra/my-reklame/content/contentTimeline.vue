<template >
  <!--begin::List Widget 1-->
  <div class="card" :class="widgetClasses" >

    <!--begin::Body-->
    <div class="card-body pt-5" >
      <template v-for="(item, index) in items" :key="index">
        <!--begin::Item-->
        <div
          :class="{ 'mb-7': items.length - 1 !== index }"
          class="d-flex align-items-center"
        >
          <!--begin::Symbol-->
          <div class="symbol symbol-50px me-5">
            <span :class="`bg-light-primary`" class="symbol-label">
              <span
                :class="`svg-icon-primary`"
                class="svg-icon svg-icon-2x"
              >
                <inline-svg :src="getAssetPath(`media/icons/duotune/electronics/elc004.svg`)" />
              </span>
            </span>
          </div>
          <!--end::Symbol-->

          <!--begin::Text-->
          <div class="d-flex flex-column">
            <a href="#" class="text-dark text-hover-primary fs-6 fw-bold">{{
              item.title
            }}</a>

            <span class="text-muted fw-semobold text-truncated" >{{ item.description }}</span>
          </div>
          <!--end::Text-->
        </div>
        <!--end::Item-->
      </template>
      <div class="separator my-2"></div>
    </div>
    <!--end::Body-->
  </div>
  <!--end::List Widget 1-->
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent } from "vue";
import Dropdown1 from "@/components/dropdown/Dropdown1.vue";

export default defineComponent({
  name: "contenTimline-myReklame",
  components: {
    Dropdown1,
  },
  props: {
    widgetClasses: String,
  },
  setup() {
    const items = [
      {
        icon: getAssetPath("media/icons/duotune/electronics/elc004.svg"),
        color: "success",
        title: "Project Briefing",
        description: "Project Manager",
      },
    ];

    return {
      items,
      getAssetPath,
    };
  },
});
</script>
