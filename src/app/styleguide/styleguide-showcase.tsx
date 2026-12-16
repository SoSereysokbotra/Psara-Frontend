"use client";

import { useState } from "react";
import type { Locale } from "@/config/site";
import { getMessages } from "@/lib/i18n";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  EmptyState,
  ErrorState,
  FeedbackBanner,
  Icon,
  ImagePlaceholder,
  Input,
  Pagination,
  Price,
  Select,
  Skeleton,
  StatusBadge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type IconName,
} from "@/components/ui";

const allIcons: readonly IconName[] = [
  "cart",
  "heart",
  "search",
  "user",
  "store",
  "menu",
  "close",
  "check",
  "warning",
  "error",
  "info",
  "chevron-left",
  "chevron-right",
  "globe",
  "plus",
  "minus",
  "trash",
  "image",
  "loader",
];

export interface StyleguideShowcaseProps {
  locale: Locale;
}

export function StyleguideShowcase({ locale }: StyleguideShowcaseProps) {
  const messages = getMessages(locale);
  const { sections, samples } = messages.styleguide;

  const [page, setPage] = useState(1);
  const [agreed, setAgreed] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="flex flex-col gap-10">
      {/* 1. Buttons */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.buttons}
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">{samples.primary}</Button>
          <Button variant="secondary">{samples.secondary}</Button>
          <Button variant="outline">{samples.outline}</Button>
          <Button variant="ghost">{samples.ghost}</Button>
          <Button variant="danger">{samples.danger}</Button>
          <Button loading>{samples.loadingButton}</Button>
          <Button disabled>{samples.disabled}</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">{samples.small}</Button>
          <Button size="md">{samples.medium}</Button>
          <Button size="lg">{samples.large}</Button>
        </div>
      </section>

      {/* 2. Inputs, Select & Checkbox */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.inputs}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Input
            label={samples.nameLabel}
            placeholder={samples.namePlaceholder}
            hint={samples.nameHint}
          />
          <Input
            label={samples.emailLabel}
            placeholder={samples.emailPlaceholder}
            error={samples.emailError}
            defaultValue="invalid"
          />
          <Select
            label={samples.provinceLabel}
            options={[
              { value: "pp", label: samples.provincePhnomPenh },
              { value: "sr", label: samples.provinceSiemReap },
              { value: "btb", label: samples.provinceBattambang },
            ]}
          />
        </div>
        <Checkbox
          label={samples.agreeLabel}
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
        />
      </section>

      {/* 3. Badges & Statuses */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.badges}
        </h2>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="default">{samples.badgeDefault}</Badge>
          <Badge variant="muted">{samples.badgeMuted}</Badge>
          <StatusBadge tone="success" label={samples.statusPaid} />
          <StatusBadge tone="warning" label={samples.statusPending} />
          <StatusBadge tone="danger" label={samples.statusCancelled} />
          <StatusBadge tone="info" label={samples.statusInfo} />
        </div>
      </section>

      {/* 4. Feedback Banners */}
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.feedback}
        </h2>
        <FeedbackBanner tone="success" message={samples.bannerSuccess} />
        <FeedbackBanner tone="warning" message={samples.bannerWarning} />
        <FeedbackBanner tone="danger" message={samples.bannerDanger} />
        <FeedbackBanner tone="info" message={samples.bannerInfo} />
      </section>

      {/* 5. Cards, Price & Image Placeholder */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.cardsAndPrice}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="flex flex-col">
            <CardContent className="pt-5">
              <ImagePlaceholder label={messages.common.noImage} />
            </CardContent>
            <CardHeader className="border-t border-border">
              <CardTitle>{samples.cardTitle}</CardTitle>
              <p className="text-sm text-foreground-muted">
                {samples.cardSubtitle}
              </p>
            </CardHeader>
            <CardFooter className="mt-auto justify-between">
              <Price
                money={{ amount: "18.50", currency: "USD" }}
                locale={locale}
              />
              <Button size="sm">{messages.actions.addToCart}</Button>
            </CardFooter>
          </Card>

          <Card className="flex flex-col">
            <CardContent className="pt-5">
              <ImagePlaceholder label={messages.common.noImage} />
            </CardContent>
            <CardHeader className="border-t border-border">
              <CardTitle>{samples.khmerSampleTitle}</CardTitle>
              <p className="text-sm text-foreground-muted">
                {samples.cardSubtitle}
              </p>
            </CardHeader>
            <CardFooter className="mt-auto justify-between">
              <Price money={{ amount: null, currency: "USD" }} locale={locale} />
              <Button size="sm" disabled>
                {messages.actions.addToCart}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* 6. Table & Pagination */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.tableAndPagination}
        </h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{samples.tableColItem}</TableHead>
              <TableHead align="right">{samples.tableColQty}</TableHead>
              <TableHead align="right">{samples.tableColTotal}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>{samples.cardTitle}</TableCell>
              <TableCell align="right">2</TableCell>
              <TableCell align="right">
                <Price
                  money={{ amount: "37.00", currency: "USD" }}
                  locale={locale}
                />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>{samples.khmerSampleTitle}</TableCell>
              <TableCell align="right">1</TableCell>
              <TableCell align="right">
                <Price
                  money={{ amount: "12.50", currency: "USD" }}
                  locale={locale}
                />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <Pagination
          page={page}
          totalPages={5}
          onPageChange={setPage}
          navLabel={messages.pagination.label}
          previousLabel={messages.actions.previous}
          nextLabel={messages.actions.next}
          pageLabel={messages.pagination.pageOf}
        />
      </section>

      {/* 7. Loading, Empty & Error States */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.states}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="flex flex-col gap-3 py-5">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
          <EmptyState
            title={messages.states.emptyTitle}
            description={messages.states.emptyDescription}
          />
          <ErrorState
            title={messages.states.errorTitle}
            description={messages.states.errorDescription}
            retryLabel={messages.actions.retry}
            onRetry={() => {}}
          />
        </div>
      </section>

      {/* 8. Confirmation Dialog */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.dialog}
        </h2>
        <div>
          <Button variant="danger" onClick={() => setDialogOpen(true)}>
            {messages.actions.openDialog}
          </Button>
        </div>
        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title={samples.dialogTitle}
          description={samples.dialogDescription}
          closeLabel={messages.actions.close}
          footer={
            <>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                {messages.actions.cancel}
              </Button>
              <Button variant="danger" onClick={() => setDialogOpen(false)}>
                {messages.actions.confirm}
              </Button>
            </>
          }
        />
      </section>

      {/* 9. Icons */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-foreground">
          {sections.icons}
        </h2>
        <div className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-surface p-4">
          {allIcons.map((name) => (
            <div
              key={name}
              className="flex flex-col items-center gap-1.5 px-2 py-1 text-foreground"
            >
              <Icon name={name} size="md" />
              <span className="text-xs text-foreground-muted">{name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
